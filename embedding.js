const { pipeline } = require("@huggingface/transformers");
const Document = require("./model/document");

let extractor = null;
// Load model only once
async function getExtractor() {
  if (!extractor) {
    extractor = await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2");
  }
  return extractor;
}
exports.createEmbedding = async (chunks) => {
  let extractor = await getExtractor();

  let embeddings = [];

  for (const chunk of chunks) {
    const output = await extractor(chunk, {
      pooling: "mean",
      normalize: true,
    });
    embeddings.push({
      text: chunk,
      embedding: output.tolist()[0],
    });
  }
  await Document.insertMany(embeddings);

  return embeddings;
};

exports.questionEmbedding=async(que)=>{
    const extractor = await getExtractor();
    const output=await extractor(que, {
      pooling: "mean",
      normalize: true,
    })
    return output.tolist()[0]
}
