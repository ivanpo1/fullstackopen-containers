require('dotenv').config()

const PORT = process.env.PORT || 3000
// const MONGODB_URI = process.env.NODE_ENV === 'test'
//   ? process.env.TEST_MONGODB_URI
//   : process.env.MONGODB_URI

const getMongoURI = () => {
    switch (process.env.NODE_ENV) {
        case 'test':
            return process.env.TEST_MONGODB_URI
        case 'development':
            return process.env.DEV_MONGODB_URI
        default:
            return process.env.MONGODB_URI
    }
}

module.exports = { MONGODB_URI: getMongoURI(), PORT }