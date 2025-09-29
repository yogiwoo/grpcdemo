const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const PROTO_PATH = '../service.proto';
const packageDefinition = protoLoader.loadSync(PROTO_PATH);
const proto = grpc.loadPackageDefinition(packageDefinition);

function sendData(call, callback) {
  callback(null, { message: 'Data sent from service2' });
}

const server = new grpc.Server();
server.addService(proto.DataService.service, { SendData: sendData });

server.bindAsync('0.0.0.0:50051', grpc.ServerCredentials.createInsecure(), () => {
  console.log('gRPC server running on port 50051');
  server.start();
});
// const express=require('express');
// const app=express();
// const p=3000;

// app.get("/sendData",(req,res)=>{
//     res.send("Data sent from service2");
// })

// app.listen(p,()=>{
//     console.log(`Service2 is running on port ${p}`);
// });
