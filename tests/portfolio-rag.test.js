import test from 'node:test'
import assert from 'node:assert/strict'
import {answerPortfolio,retrieve} from '../server/portfolio-rag.js'
test('retrieves Nexus evidence',()=>assert.ok(retrieve('NexusRAG reranking').some(d=>d.id==='nexus')))
test('unknown topic abstains',async()=>assert.equal((await answerPortfolio('volcano dinosaur')).mode,'abstained'))
test('no credentials returns honest excerpts',async()=>assert.equal((await answerPortfolio('NexusRAG')).mode,'search-only'))
const mock=value=>async()=>({ok:true,json:async()=>({choices:[{message:{content:JSON.stringify(value)}}]})})
test('rejects invented source IDs',async()=>assert.rejects(()=>answerPortfolio('NexusRAG',{apiKey:'test',model:'test',fetchImpl:mock({answer:'Invented',source_ids:['private'],abstained:false})})))
test('valid answer maps sources to public links',async()=>{
 const r=await answerPortfolio('NexusRAG',{apiKey:'test',model:'test',fetchImpl:mock({answer:'NexusRAG uses FastAPI.',source_ids:['nexus'],abstained:false})})
 assert.equal(r.mode,'grounded');assert.equal(r.citations[0].route,'https://github.com/safvenn/RAG-project--1')
})
test('abstention removes unsupported claims',async()=>{
 const r=await answerPortfolio('NexusRAG salary',{apiKey:'test',model:'test',fetchImpl:mock({answer:'unsupported',source_ids:[],abstained:true})})
 assert.equal(r.abstained,true);assert.deepEqual(r.citations,[])
})
