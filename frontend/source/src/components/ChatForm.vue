<template>
	<!-- Форма отправки сообщения -->
	<form @submit.prevent>
		<input type="text" v-model="messageText" placeholder="Введите сообщение..." />
		<button @click="sendMessage">Отправить</button>
	</form>
</template>

<script>
export default {
	// Данные
	data() {
		return {
			messageText: ''
		}
	},
	// Методы
	methods: {
		// Метод для отправки сообщения
		sendMessage() {
			this.$emit('handleNewMessage', this.messageText);
			this.messageText = '';
		}
	},
	// Эмиты
	emits: ['handleNewMessage'],
}
</script>

<style scoped>
form {
	display: flex;
	margin-top: 20px;
}
input {
	flex: 1;
	padding: 10px;
	font-size: 16px;
	border: 1px solid #ccc;
	border-radius: 4px;
}
button {
	padding: 10px 20px;
	font-size: 16px;
	border: none;
	border-radius: 4px;
	background-color: #007bff;
	color: white;
	cursor: pointer;
	margin-left: 10px;
}
button:hover {
	background-color: #0056b3;
}
</style>