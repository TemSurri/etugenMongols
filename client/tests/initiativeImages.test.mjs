import test from "node:test";
import assert from "node:assert/strict";
import { AxiosError } from "axios";
import { api } from "../src/api/client.ts";
import { coverFileError, MAX_COVER_BYTES, initiativeCoverUrl, initiativeCoverAlt, readCoverBase64, uploadInitiativeCover } from "../src/sections/initiatives/images.ts";
import { getAdminInitiatives, getPublishedPrograms } from "../src/sections/initiatives/api.ts";
import { initiativeForm } from "../src/sections/admin/model/initiativeEditor.ts";
import { saveInitiativeWithCover } from "../src/sections/admin/model/saveInitiativeWithCover.ts";

const imageId = "66cb4aa0-5f66-4f23-a676-3ab77db023ad";
const initiative = { id: "44cb4aa0-5f66-4f23-a676-3ab77db023ad", slug: "image-test", type: "EVENT", titleEn: "Event", titleMn: "Арга хэмжээ", descriptionEn: null, descriptionMn: null, startTime: null, endTime: null, dates: [], location: null, published: false, registerable: false, registrationCost: null, availableSpots: null, coverImage: null, coverImageAltEn: "English image", coverImageAltMn: "Монгол зураг" };
const file = new File([new Uint8Array([137, 80, 78, 71])], "cover.png", { type: "image/png" });
const payload = request => JSON.parse(request.data);

async function withApi(handler, run) {
  const previous = { adapter: api.defaults.adapter, window: globalThis.window, reader: globalThis.FileReader };
  const calls = [];
  globalThis.window = { dispatchEvent() {} };
  // Browser FileReader stand-in; no runtime mocks are added to the application.
  globalThis.FileReader = class {
    readAsDataURL(blob) {
      blob.arrayBuffer().then(bytes => {
        this.result = `data:${blob.type};base64,${Buffer.from(bytes).toString("base64")}`;
        this.onload();
      }).catch(() => this.onerror());
    }
  };
  api.defaults.adapter = async request => {
    calls.push(request);
    const data = await handler(request, calls);
    return { data, status: 200, statusText: "OK", headers: {}, config: request };
  };
  try { await run(calls); }
  finally { api.defaults.adapter = previous.adapter; globalThis.window = previous.window; globalThis.FileReader = previous.reader; }
}

test("cover file rules enforce decoded size boundaries and supported MIME types", () => {
  for (const type of ["image/jpeg", "image/png", "image/webp"]) {
    assert.equal(coverFileError({ size: MAX_COVER_BYTES, type }), null);
    assert.equal(coverFileError({ size: MAX_COVER_BYTES + 1, type }), "size");
    assert.equal(coverFileError({ size: 0, type }), "size");
  }
  for (const type of ["image/gif", "image/svg+xml", "text/plain", ""]) assert.equal(coverFileError({ size: 1, type }), "type");
});

test("image URLs use the configured API prefix and localized alt text; non-UUID covers fall back", () => {
  const old = api.defaults.baseURL;
  try {
    api.defaults.baseURL = "https://api.example.test/service/";
    assert.equal(initiativeCoverUrl(imageId), `https://api.example.test/service/images/${imageId}`);
    api.defaults.baseURL = "/api";
    assert.equal(initiativeCoverUrl(imageId), `/api/images/${imageId}`);
    for (const value of [null, "", "not-an-image-id", "https://legacy.example/image.jpg"]) assert.equal(initiativeCoverUrl(value), undefined);
    assert.equal(initiativeCoverAlt(initiative, "mn"), "Монгол зураг");
    assert.equal(initiativeCoverAlt({ ...initiative, coverImageAltEn: " " }, "en"), "Event");
  } finally { api.defaults.baseURL = old; }
});

test("upload sends only base64 bytes and accepts an empty 200 with session and CSRF intact", async () => {
  const previous = api.defaults.headers.common["X-XSRF-TOKEN"];
  try {
    api.defaults.headers.common["X-XSRF-TOKEN"] = "test-csrf";
    await withApi(() => "", async calls => {
      const blob = await readCoverBase64(file);
      assert.equal(blob, "iVBORw==");
      assert.equal(await uploadInitiativeCover(initiative.id, blob, file.type), undefined);
      assert.equal(calls[0].url, "/images");
      assert.equal(calls[0].method, "post");
      assert.equal(calls[0].withCredentials, true);
      assert.equal(calls[0].headers.get("X-XSRF-TOKEN"), "test-csrf");
      assert.deepEqual(payload(calls[0]), { initiativeId: initiative.id, blob, contentType: "image/png" });
    });
  } finally {
    if (previous === undefined) delete api.defaults.headers.common["X-XSRF-TOKEN"];
    else api.defaults.headers.common["X-XSRF-TOKEN"] = previous;
  }
});

test("create precedes upload; an upload failure retries the same initiative without recreating", async () => {
  let failUpload = true;
  let checkpoint = {};
  await withApi(request => {
    if (request.url === "/initiatives/admin/create") { assert.equal("coverImage" in payload(request), false); return initiative; }
    if (request.url === "/images") {
      if (failUpload) throw new AxiosError("unstructured failure");
      return "";
    }
    return [{ ...initiative, coverImage: imageId }];
  }, async calls => {
    const save = () => saveInitiativeWithCover(initiativeForm(initiative), file, checkpoint, value => { checkpoint = value; }, () => {});
    await assert.rejects(save);
    assert.equal(checkpoint.saved.id, initiative.id);
    assert.deepEqual(calls.map(r => r.url), ["/initiatives/admin/create", "/images"]);
    failUpload = false;
    const result = await save();
    assert.equal(result.coverImage, imageId);
    assert.deepEqual(calls.map(r => r.url), ["/initiatives/admin/create", "/images", "/images", "/initiatives/admin/events"]);
  });
});

test("confirmed upload plus failed refetch retries only the read, including for programs", async () => {
  const program = { ...initiative, type: "PROGRAM" };
  let checkpoint = { saved: program };
  let failRead = true;
  await withApi(request => {
    if (request.url === "/images") return "";
    assert.equal(request.url, "/initiatives/admin/programs");
    if (failRead) throw new Error("network unavailable");
    return [{ ...program, coverImage: imageId }];
  }, async calls => {
    const save = () => saveInitiativeWithCover(initiativeForm(program), file, checkpoint, value => { checkpoint = value; }, () => {});
    await assert.rejects(save);
    assert.equal(checkpoint.needsCoverRefresh, true);
    failRead = false;
    assert.equal((await save()).coverImage, imageId);
    assert.deepEqual(calls.map(r => r.url), ["/images", "/initiatives/admin/programs", "/initiatives/admin/programs"]);
  });
});

test("metadata failure prevents upload; successful editing preserves both localized alt fields", async () => {
  let failEdit = true;
  let checkpoint = { saved: initiative };
  const form = { ...initiativeForm(initiative), coverImageAltEn: "New English", coverImageAltMn: "Шинэ зураг" };
  const edited = { ...initiative, coverImageAltEn: form.coverImageAltEn, coverImageAltMn: form.coverImageAltMn };
  await withApi(request => {
    if (request.method === "patch") {
      assert.deepEqual(payload(request), [{ category: "COVER_IMAGE_ALT_EN", stringVal: "New English" }, { category: "COVER_IMAGE_ALT_MN", stringVal: "Шинэ зураг" }]);
      if (failEdit) throw new Error("edit failed");
      return edited;
    }
    return request.url === "/images" ? "" : [{ ...edited, coverImage: imageId }];
  }, async calls => {
    const save = () => saveInitiativeWithCover(form, file, checkpoint, value => { checkpoint = value; }, () => {});
    await assert.rejects(save);
    assert.equal(calls.length, 1);
    failEdit = false;
    assert.equal((await save()).coverImageAltMn, form.coverImageAltMn);
  });
});

test("missing or unchanged cover after a successful upload is not reported as complete", async () => {
  let checkpoint = { saved: initiative };
  await withApi(request => request.url === "/images" ? "" : [initiative], async () => {
    await assert.rejects(() => saveInitiativeWithCover(initiativeForm(initiative), file, checkpoint, value => { checkpoint = value; }, () => {}), /not reflected/);
    assert.equal(checkpoint.needsCoverRefresh, true);
  });
});

test("admin loads events and programs; public program reads exclude unpublished and event records", async () => {
  const program = { ...initiative, id: "program", type: "PROGRAM", published: true };
  await withApi(request => request.url.endsWith("/events") ? [initiative] : [initiative, program, { ...program, id: "draft", published: false }], async calls => {
    assert.deepEqual((await getAdminInitiatives()).map(item => item.id), [initiative.id, "program", "draft"]);
    assert.deepEqual((await getPublishedPrograms()).map(item => item.id), ["program"]);
    assert.deepEqual(calls.map(request => request.url), ["/initiatives/admin/events", "/initiatives/admin/programs", "/initiatives/programs/published"]);
  });
});
