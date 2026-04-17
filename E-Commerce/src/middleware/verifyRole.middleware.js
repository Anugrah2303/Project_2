const verifyRole = (...arg) => {
    try {

        return (req, res, next) => {
            if (arg.includes(req.user.role)) next()
            else return res.status(403).json({ success: false, message: "Forbidden" });
        }

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server Error" });
    }
};

export default verifyRole;

