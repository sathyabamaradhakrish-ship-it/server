// setup the fs for writing the log file
const fs=require('fs');

const logger=async(req,res,next)=>{
    const logDate=`Request received at:${new Date().toISOString()}\n Request method:${req.method}\nRequest body:${JSON.stringify(req.body)}
    \nRequest params:${JSON.stringify(req.params)}\ncookies:${JSON.stringify(req.cookies)}\nRequest headers:${JSON.stringify(req.headers)}\n\n`
    const currentDate=new Date().toISOString().split('T')[0];
    fs.appendFile('./log/request_log_'+currentDate+'.log',logDate,(err)=>{
        if(err){
            console.error('Error Writing log to file:',err);
        }
    })
    next();
}
module.exports=logger;