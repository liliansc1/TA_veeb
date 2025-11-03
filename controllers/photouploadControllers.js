const mysql = require("mysql2/promise");
const fs = require("fs").promises;
const sharp = require("sharp");
const dbInfo = require("../vp2025config");

const dbConf = {
	host:dbInfo.configData.host,
	user:dbInfo.configData.user,
	password: dbInfo.configData.password,
	database: dbInfo.configData.database
};

//@desc Home page for uploading gallery photos
//@route GET /eestifilm
//access public

const photouploadPage = (req, res)=>{
    res.render("galleryphotoupload");
};

const photouploadPagePost = async (req, res)=>{
    let conn;
	console.log(req.body)
	console.log(req.file)
	try {
		const fileName = "vp_" + Date.now() + ".jpg";
		console.log(fileName);
		await fs.rename(req.file.path, req.file.destination + fileName);
		//loon normaalsuuruse 800x600
		await sharp(req.file.destination + fileName).resize(800,600).jpeg({quality: 90});toFile("./public/gallery/normal/" + fileName);
		//loon thumbnail pildi 100x100
		await sharp(req.file.destination + fileName).resize(100,100).jpeg({quality: 90});toFile("./public/gallery/thumbs/" + fileName);
		conn = await mysql.createConnection(dbConf);
		let sqlReq = "INSERT INTO galleryphotos (filename, origname, alttext, privacy, userid) VALUES(?,?,?,?,?)";
		//KUNA KASUTAJAKONTOSID VEEL EI OLE, SIIS MAARAME USERID = 1
		const userId = 1;
		const [result] = await connn.execute(sqlReq, [fileName, req.file.originalname, req.body.altInput, req.body.privacyInput, userId]);
		console.log("Salvestati kirje: " + result.insertId);
		res.render("galleryphotoupload");
	}
	catch(err) {
		console.log(err);
		res.render("galleryphotoupload");
	
	}
	finally{
		if(conn){
        await conn.end();
        console.log("Andmebaasi ühendus suletud.");
        }
	}
}
    
module.exports = {
    photouploadPage,
	photouploadPagePost
};