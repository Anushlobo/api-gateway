npm i pm2 -g 
pm2 start src/server.js
pm2 list 
pm2 stop server
pm2 delete server


this is for load balancing

pm2 scale app 0 
pm2 scale app max

pm2 commands for the deployment

const a:string