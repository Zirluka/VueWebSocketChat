<template>
	<ChatWindow :messages="messages" />
	<ChatForm @handleNewMessage="addMessage" />
</template>

<script>
import ChatWindow from "@/components/ChatWindow.vue"
import ChatForm from "@/components/ChatForm.vue"

export default {
	// Компонены
	components: {
		ChatWindow,
		ChatForm,
	},
	// Данные
	data() {
		return {
			// Массив для хранения сообщений
			messages: [],
			// WebSocket подключение
			ws: null,
		}
	},
	// Методы
	methods: {
		// Метод для отправки сообщения на сервер
		addMessage(newMessage) {
			if (newMessage.trim() === "") return // Проверка на пустое сообщение
			// Отправка сообщения на сервер (не добавляем локально!)
			if (this.ws && this.ws.readyState === WebSocket.OPEN) {
				this.ws.send(newMessage)
			}
		},
	},
	// Жизненный цикл
	mounted() {
		// Подключение к WebSocket серверу
		this.ws = new WebSocket("ws://localhost:3000")

		this.ws.onopen = () => {
			// Добавляем сообщение о подключении в чат
      this.addMessage("Пользователь подключился к чату")
		}

		this.ws.onmessage = event => {
			// Получение сообщения с сервера (парсим JSON)
			const message = JSON.parse(event.data)
			this.messages.push(message)
		}
	},
}
</script>

<style>
* {
	margin: 0;
	padding: 0;
	box-sizing: border-box;
}
body {
	min-height: 100vh;
	display: flex;
	justify-content: center;
	align-items: center;
	background-color: #f8f8f8;
	flex-direction: column;
}
</style>
