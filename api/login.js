const jwt = require('jsonwebtoken');

module.exports = (req, res) => {
    // Deliberate vulnerable secret used for the CTF challenge
    const secret = 's3cr3t_sauce_1337';
    
    // Issue a token for a guest user
    const token = jwt.sign(
        { username: 'guest', role: 'guest' },
        secret,
        { expiresIn: '1h' }
    );
    
    res.status(200).json({ token });
};
