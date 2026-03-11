import { createProxyMiddleware } from "http-proxy-middleware";
import { SERVICES } from "../config/servers.js";

const productProxy=createProxyMiddleware({
    target:SERVICES.PRODUCT_SERVICE,
    changeOrigin:true,
    ignorePath:false,
    pathRewrite:{
        "^/":"/api/v1/products",
    },
});
export default productProxy;