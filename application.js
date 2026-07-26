const {createEmbedding,questionEmbedding}=require('./embedding');
const Document = require("./model/document");
const {generateMsg}=require('./llm')


exports.main = async (text) => {
  const queVector=await questionEmbedding(text);
  const results = await Document.aggregate([
    {
        $vectorSearch: {
            index: "vector_index",
            path: "embedding",
            queryVector: queVector,
            numCandidates: 100,
            limit: 3
        }
    }
]);
const context = results
    .map(result => result.text)
    .join("\n\n");
   let llmResponse= generateMsg(text,context);
   return llmResponse;
};
