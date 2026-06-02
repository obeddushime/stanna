import db from "../config/db.js";

export const insertStockOut= (req,res) => {
    const {StockOutQuantity,StockOutUnitPrice,StockOutTotalPrice,StockOutDate}=req.body;
    const sql="INSERT INTO stock_out(StockOutQuantity,StockOutUnitPrice,StockOutTotalPrice,StockOutDate)VALUES(?,?,?,?)";
    db.query(sql,[StockOutQuantity,StockOutUnitPrice,StockOutTotalPrice,StockOutDate],(err,result)=>{
        if(err){
            res.send("failed to insert");
        }else{
            res.send("data inserted");
        }
    });
}

export const getStockOut = (req,res) => {  
    const sql="SELECT * FROM stock_out";
    db.query(sql,(err,result)=>{
        if(err){
            res.send("failed to fetch data");
        }else{
            res.json(result);
        }
    });
}

export const getStockOutById = (req,res) => {
    const Out_id=req.params.id;
    const sql="SELECT * FROM stock_out WHERE Out_id=?";
    db.query(sql,[Out_id],(err,result)=>{
        if(err){
            res.send("failed to fetch");
        }else if(result.length===0){
            res.send("user not found");
        }else{
            res.json(result[0]);
        }
    });

}
export const putStockOut= (req,res) => {
    const Out_id=req.params.id;
    const {StockOutQuantity,StockOutUnitPrice,StockOutTotalPrice,StockOutDate}=req.body;
    const sql="UPDATE stock_out SET StockOutQuantity=?,StockOutUnitPrice=?,StockOutTotalPrice=?,StockOutDate=? WHERE Out_id=?";
    db.query(sql,[StockOutQuantity,StockOutUnitPrice,StockOutTotalPrice,StockOutDate,Out_id],(err,result)=>{
        if(err){
            res.send("failed to update");
        }else{
            res.send("data updated"); 
        }
    });
}
export const deleteStockOutById= (req,res) => {
    const Out_id=req.params.id;
    const sql="DELETE FROM stock_out WHERE Out_id=?";
    db.query(sql,[Out_id],(err,result)=>{
        if(err){
            res.send("failed to delete");  
        }else{
            res.send("data deleted");
        }
    });
}
