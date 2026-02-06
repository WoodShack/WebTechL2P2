const express = require("express");
const fs = require("fs").promises;
const router = express.Router();

function simulateDelay(ms) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve();
        }, ms);
    });
}

router.get("/",(req,res)=>{
    res.send("Index");
})

router.get("/callback",(req,res)=>{
    setTimeout(()=>{
        const data = {id: 1, name: 'Scott'};
        res.json(data);
    }, 1000);
})

router.get("/promise",(req,res)=>{
    new Promise((resolve, reject)=>{
        setTimeout(()=>{
            const data = {id: 1, name: 'Scott'};
            resolve(data);
        }, 1000);
    }).then((data)=>{
        res.json(data);
    }).catch((error)=>{
        res.status(500).json({error: "Promise error: " + error.message});
    });
})

router.get("/async", async (req,res)=>{
    try {
        const data = await new Promise((resolve)=>{
            setTimeout(()=>{
                const data = {id: 1, name: 'Scott'};
                resolve(data);
            }, 1000);
        });
        res.json(data);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
})

router.get("/file", async (req,res)=>{
    try {
        const data = await fs.readFile("file.txt", "utf8");
        res.json({file: data});
    } catch (error) {
        res.status(500).json({error: error.message});
    }
})


router.get("/chain", async (req,res)=>{
    try {
        const messages = [];
        
        messages.push("Logging in...");
        await simulateDelay(1000);
        messages.push("Login successful!");
        
        messages.push("Fetching data...");
        await simulateDelay(1000);
        messages.push("Data fetched successfully!");
        
        messages.push("Rendering...");
        await simulateDelay(1000);
        messages.push("Render complete!");
        
        console.log(messages.join("\n"));
        res.json({messages});
    } catch (error) {
        res.status(500).json({error: error.message});
    }
})

module.exports = router;