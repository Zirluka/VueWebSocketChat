// WebSocket init
const websocket = new require("ws")
const websocket_server = new websocket.Server({ port: 3000 })

// Обработка подключения клиента
websocket_server.on("connection", ws => {
	console.log("Клиент подключился")

// Обработка входящих сообщений
	ws.on("message", message => {
		// Конвертируем Buffer в строку
		const messageText = message.toString()

		// Отправка сообщения всем подключенным клиентам
		websocket_server.clients.forEach(client => {
			if (client.readyState === websocket.OPEN) {
				client.send(
					JSON.stringify({
						id: Date.now(),
						text: messageText,
					})
				)
			}
		})
	})
})
