require("dotenv").config();

const { PDFLoader } = require("@langchain/community/document_loaders/fs/pdf");
const { RecursiveCharacterTextSplitter } = require("@langchain/textsplitters");

const connectdb = require("./db");
const { createEmbedding } = require("./embedding");
const Document = require("./model/document");

async function ingestDocument() {
  try {
    await connectdb();
    const loader = new PDFLoader("./cg-internal-docs.pdf", {
      splitPages: false,
    });

    const docs = await loader.load();
    const splitter = new RecursiveCharacterTextSplitter({
      chunkSize: 500,
      chunkOverlap: 100,
    });

    const chunks = await splitter.splitText(docs[0].pageContent);

    // Optional: remove old embeddings
    await Document.deleteMany({});
    
    // Creates embeddings and saves to MongoDB
    await createEmbedding(chunks);
    process.exit(0);
  } catch (error) {
    process.exit(1);
  }
}

ingestDocument();
