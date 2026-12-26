const express=require("express");
const cors=require("cors");
const mysql2=require("mysql2");
require("dotenv").config();

const PORT=process.env.PORT

const app=express();
app.use(express.json());
app.use(cors());

const con=mysql2.createConnection({
	user:process.env.UNAME,
	password:process.env.PASSWORD,
	host:process.env.HOST,
	database:process.env.DATABASE
});

app.post("/ss",(req,res)=>{
	let rno=req.body.r;
	let name=req.body.n;
	let marks=req.body.m;

	let sql="insert into student(rno,name,marks)values(?,?,?)";
	let data=[rno,name,marks];
	con.execute(sql,data,(error,response)=>{
		if(error)
			return res.send(error);
		else
			return res.send(response);
	});
});

app.get("/gs",(req,res)=>{
	let sql="select rno,name,marks from student";
	con.execute(sql,(error,response)=>{
		if(error)
			return res.send(error);
		else
			return res.send(response);
	});
});

app.put("/us",(req,res)=>{
	let rno=req.body.r;
	let name=req.body.n;
	let marks=req.body.m;

	let sql="update student set name=?,marks=? where rno=?";
	let data=[name,marks,rno];
	con.execute(sql,data,(error,response)=>{
		if(error)
			return res.send(error);
		else
			return res.send(response);
	});
});
app.delete("/ds",(req,res)=>{
	let rno=req.body.rno;
	console.log(rno);
	let sql="delete from student where rno=?";
	let data=[rno];
	con.execute(sql,data,(error,response)=>{
		if(error)
			return res.send(error);
		else
			return res.send(response);
	});
});
app.listen(PORT,()=>{
	console.log("ready @"+PORT);
});

