import db from "../config/db.js";

export const InsertStockIn = (req,res) => {
   const {StockInQuantity,StockInDate}=req.body;
   const sql="INSERT INTO stock_in (StockInQuantity,StockInDate)VALUES(?,?)";
   db.query(sql,[StockInQuantity,StockInDate],(err,result) => {
       if(err){
           res.send("failed to insert");
       }else{
           res.send("data inserted carefully");
       }
   });
}

export const getStockIn = (req,res) => {
  const sql="SELECT * FROM stock_in";
  db.query(sql,(err,result)=>{
    if(err){
      return res.status(500).json(err);
    }
    return res.status(200).json(result);
  });
}

export const getStockInById = (req,res) => {
  const id=req.params.id;
  const sql="SELECT * FROM stock_in WHERE stock_id=?";
  db.query(sql,[id],(err,result)=>{
    if(err) return res.status(500).json(err);
    if(result.length===0) return res.status(404).json({message:"not found"});
    res.json(result[0]);
  });
}

export const putStockIn = (req,res) => {
  const id=req.params.id;
  const {StockInQuantity,StockInDate}=req.body;
  const sql="UPDATE stock_in SET StockInQuantity=?,StockInDate=? WHERE stock_id=?";
  db.query(sql,[StockInQuantity,StockInDate,id],(err)=>{
    if(err) return res.send("failed to update");
    res.send("data updated");
  });
}

export const deleteStockIn = (req,res) => {
  const id=req.params.id;
  const sql="DELETE FROM stock_in WHERE stock_id=?";
  db.query(sql,[id],(err,result)=>{
    if(err) return res.status(500).json({error:err.message});
    res.json({message:"deleted",affected:result.affectedRows});
  });
}
