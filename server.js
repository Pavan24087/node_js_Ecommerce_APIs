const http = require("http")
const url = require("url")
const {readFile,writeFile} = require("./products/product.js")
const {v4} = require("uuid")
http.createServer((req,res)=>{
    const parsedURL = url.parse(req.url)
    const pathname = parsedURL.pathname
    const method = req.method
    const path = pathname.split("/")
    const id =path[2]
    console.log(id)
   
// get all products:-

    if(method == "GET" && pathname == "/products"){
        const data = readFile()
        res.writeHead(200)
        res.write(JSON.stringify(data))
        return res.end()
    }

//get product by id:-

    else if(method == "GET" && pathname == `/products/${id}`){
        const data = readFile()
        const products = data.find((item)=> item.id == id)
        if(products){
            res.writeHead(200)
            res.write(JSON.stringify(products))
            return res.end()
        }else{
            res.writeHead(404)
            res.write("product not found")
            return res.end()
        }  
    }

//add products:-

    else if(method == "POST" && pathname == "/addproducts"){
        let body = ""
        req.on("data",(d) =>{
            body+=d;
        });
        
        req.on("end",()=>{
            const data = readFile()
            const inputData = JSON.parse(body)
            inputData.id = v4();
            data.push(inputData)
            console.log(data)
            writeFile(data);
            const message = {message:"Product added successfully",
                product:inputData
            }
            res.writeHead(201)
            res.write(JSON.stringify(message));
            res.end()
        })
        return 
    }
// update products:-
    else if(method == "PUT" && pathname == `/updateProduct/${id}`){
        const data = readFile()
        const checkProduct = data.find((item)=>item.id == id)
        if(checkProduct){
            let body=""
            req.on("data",(c)=>{
                body+=c
            });
            req.on("end",()=>{
                body=JSON.parse(body)
                for(value of data){
                    if(value.id == id){
                        // console.log("body...",body)
                        value.id = id;
                        value.name = body.name;
                        value.category = body.category;
                        value.price = body.price;
                    }
                }
                checkProduct.name=body.name,
                checkProduct.category=body.category,
                checkProduct.price=body.price
                console.log(checkProduct)
                
            });
            writeFile(data)
            res.writeHead(200)
            res.write("updated successfully");
            res.end();
        }else{
            res.writeHead(404)
            res.write("product not found");
            res.end();
        }
        return
    }

//DeleteProduct:-

    else if(method == "DELETE" && pathname == `/deleteProduct/${id}`){
        const data = readFile()
        const check = data.some((item)=>item.id == id)
        console.log("check value:",check)
        if(check){
           const newData = data.filter((item)=>item.id != id);
           writeFile(newData)
           res.writeHead(204)
           res.write("deleted successfully")
           res.end()
        }else{
            res.writeHead(404)
            res.write("product not found")
            res.end()
        }
        // const newData = data.filter((item)=>item.id != id);
        // console.log(newData)
        // res.write("deleted")
        // res.end()
        return;
    }
    res.writeHead(200,{"content-type":"application/Json"})
    res.write("I am server")
    res.end()
}).listen(3000,()=>{
    console.log("server running on port 3000")
})