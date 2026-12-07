import type { Initiative } from "../../initiatives/contracts";
import { createInitiative, refreshInitiative, updateInitiative } from "../../initiatives/api";
import { initiativeCoverUrl, readCoverBase64, uploadInitiativeCover } from "../../initiatives/images";
import { createInitiativeBody, initiativeChanges, type InitiativeForm } from "./initiativeEditor";

export type SaveCheckpoint = { saved?: Initiative; uploadedFile?: File; needsCoverRefresh?: boolean };
export type SaveStage = "details" | "reading" | "uploading" | "refreshing";

// Checkpoint each completed request: retries never create another initiative or
// repeat a confirmed upload just because the following read failed.
export async function saveInitiativeWithCover(
  form: InitiativeForm, file: File | null, checkpoint: SaveCheckpoint,
  onCheckpoint: (value: SaveCheckpoint) => void, onStage: (stage: SaveStage) => void,
) {
  let current = checkpoint;
  const remember = (next: SaveCheckpoint) => { current = next; onCheckpoint(next); };
  async function refreshCover() {
    onStage("refreshing");
    const saved = await refreshInitiative(current.saved!);
    if (!initiativeCoverUrl(saved.coverImage) || saved.coverImage === current.saved!.coverImage) {
      throw new Error("Uploaded cover was not reflected in the initiative response");
    }
    remember({ ...current, saved, needsCoverRefresh: false });
  }
  if (current.needsCoverRefresh) await refreshCover();
  let blob: string | undefined;
  if (file && file !== current.uploadedFile) {
    onStage("reading");
    blob = await readCoverBase64(file);
  }
  onStage("details");
  const changes = current.saved ? initiativeChanges(current.saved, form) : null;
  const saved = current.saved
    ? changes!.length ? await updateInitiative(current.saved.id, changes!) : current.saved
    : await createInitiative(createInitiativeBody(form));
  remember({ ...current, saved });
  if (file && blob !== undefined) {
    onStage("uploading");
    await uploadInitiativeCover(saved.id, blob, file.type);
    remember({ saved, uploadedFile: file, needsCoverRefresh: true });
    await refreshCover();
  }
  return current.saved!;
}
