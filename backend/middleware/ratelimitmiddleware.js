const ratelimit=require("express-rate-limit");
const limiter=ratelimit({
    windowsMs: 1*60*1000,
    limit: 5,
    message: {
        success: false,
        message: "Too many Requests so please try after some time later"
    },
    standardHeade: "draft-8",
    legacyHeader: false
})
module.exports=limiter;