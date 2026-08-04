const jwt = require('jsonwebtoken');

module.exports = (req, res) => {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Missing or invalid Authorization header' });
    }
    
    const token = authHeader.split(' ')[1];
    const secret = 's3cr3t_sauce_1337';
    
    try {
        const decoded = jwt.verify(token, secret);
        
        if (decoded.role === 'admin') {
            return res.status(200).json({ flag: "inroomctf{jWt_s3cr3t_l34k_yummmy}" });
        } else {
            return res.status(403).json({ error: 'Access Denied. You are not an admin.' });
        }
    } catch (err) {
        return res.status(401).json({ error: 'Invalid token' });
    }
};
