import mongoose from "mongoose";
import express from "express"
import Notes from "../model/notes.model.js"

const router = express.Router();


router.post('/',async(req,res)=>{
    try{
    const {title, body, userId} = req.body 
    const notes = new Notes({title,body,userId});
    await notes.save();
    res.status(201).json(notes)
    }catch(error){
        res.status(500).json({error: error.message})
    }
})

//search using pagination 
router.get('/', async (req,res)=>{
    try{
        const {search ="", page, limit} = req.query 

        //regex - this convert into -- search/i
        const regex = new RegExp(search, "g") //case insensitive 
        
        const query = { //query is just the condition, like a question you’re asking MongoDB
            $or : [
                //this is to find out whether the search word is present in title or body 
                {title: {$regex: regex}},
                {body: {$regex: regex}}
            ] 
        }
        const pagenumber = parseInt(page);
        const skip = (pagenumber -1 )*parseInt(limit)
        //Note.find(query) is the action, where MongoDB searches and returns the matching documents
        const notes = await Notes.find(query)
                            .sort({createdAt: -1}) 
                            .skip(skip)
                            .limit(parseInt(limit)) 

        const total = await Notes.countDocuments(query);
        const pages = Math.ceil(total/parseInt(limit))
        

        res.status(200).json({notes,total, pagenumber, pages})

    }catch(err){
        res.status(500).json({error:err.message})
    }
})

export default router
