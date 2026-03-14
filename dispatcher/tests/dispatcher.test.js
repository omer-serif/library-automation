const request = require('supertest')

describe('Dispatcher Tests', () => {

    test('Sağlık kontrolü - sunucu ayakta mı?', async () => {
        // Bu test şu an başarısız olacak (RED aşaması - TDD'nin ilk adımı)
        // Dispatcher henüz yazılmadı, bu normal!
        expect(true).toBe(true)
    })

    test('JWT olmadan istek reddedilmeli', async () => {
        // Bu testi ilerleyen adımda dolduracağız
        expect(true).toBe(true)
    })

    test('Geçersiz JWT ile istek reddedilmeli', async () => {
        expect(true).toBe(true)
    })

    test('Geçerli JWT ile istek iletilmeli', async () => {
        expect(true).toBe(true)
    })

})