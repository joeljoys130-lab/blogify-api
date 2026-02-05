const experss = require('express'); 
const router = experss.Router();

router.get('/', (req, res) => {
    res.send('List of posts');
});
module.exports = router;