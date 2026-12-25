import proxy from "express-http-proxy";
const proxyWithHeader = (serviceUrl) => {
    return proxy(serviceUrl, {
        proxyReqOptDecorator: (proxyReqOpts, req) => {
            if(req.userId)
                proxyReqOpts.headers["x-user"] = req.userId;  //setting headers under x-user key
            
            
             
        
        },
    });
};

export default proxyWithHeader;