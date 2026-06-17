import { homedir } from "node:os";
import { join } from "node:path";

/**
 * Where embedding artifacts live. Sibling to `~/.stateside/data/`.
 *
 *   ~/.stateside/
 *     data/        ← parquet shards (managed by stateside-core)
 *     index/       ← embeddings.parquet (this module)
 *     models/      ← @huggingface/transformers ONNX cache
 */
export function getIndexDir(): string {
  return process.env.STATESIDE_INDEX_DIR ?? join(homedir(), ".stateside", "index");
}

export function getEmbeddingsPath(): string {
  return join(getIndexDir(), "embeddings.parquet");
}

export function getModelsCacheDir(): string {
  return process.env.STATESIDE_MODELS_DIR ?? join(homedir(), ".stateside", "models");
}
