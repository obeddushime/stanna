import db from "../config/db.js";

export const insertSparePart = (req,res) => {
  const {name,category,UnitPrice,TotalPrice}=req.body;
  const sql="INSERT INTO spare_part(name,category,UnitPrice,TotalPrice)VALUES(?,?,?,?)";
  db.query(sql,[name,category,UnitPrice,TotalPrice],(err,result)=>{
    if(err){
      res.send("failed to insert");
    }else{
      res.send("data are inserted");
    }
  });
}

export const getSparePart = (req,res) => {
  const sql="SELECT * FROM spare_Part";
  db.query(sql,(err,result)=>{
    if(err){
     return res.status(500).json(err);
    }
    return res.status(200).json(result);
  
  })
}

export const getSparePartById= (req,res) => {
  const spare_id=req.params.id;
  const sql="SELECT * FROM spare_part WHERE spare_id=?";
   db.query(sql,[spare_id],(err,result)=>{ 
    if(err){
      res.send("failed to select");
    }if(result.length===0){
      res.send("no sparepart found");
    }else{
      res.json(result);
    }
  });
}

export const deleteSparePartById = (req,res) => {
  const spare_id=req.params.id;
  const sql = "DELETE FROM spare_part WHERE spare_id=?";
  db.query(sql,[spare_id],(err,result)=>{
    if(err){
      res.send("failed to delete sparepart");
    }else{
      res.send("Sparepart deleted successfully");
    }
  });
}
export const putSparePartById = (req,res) => {
  const spare_id=req.params.id;
  const {name,category,UnitPrice,TotalPrice} = req.body;
  const sql="UPDATE spare_part SET name=?,category=?,UnitPrice=?,TotalPrice=? WHERE spare_id=?";
  db.query(sql,[name,category,UnitPrice,TotalPrice,spare_id],(err,result)=>{
    if(err){
      res.send("failed to update sparepart");
    }else{
      res.send("Sparepart updated successfully");
    }
  });
}