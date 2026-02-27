<template>
	<div class="chat-window">
		<!-- Цикл, который проходится по полученным сообщениям и отоброжает их -->
		<div v-for="message in messages" :key="message.id" class="message">
			{{ message.text }}
		</div>
	</div>
</template>
<script>
export default {
	props: {
		messages: {
			type: Array,
			required: true
		}
	}
}
</script>
<style scoped>
	.chat-window {
		width: 400px;
		height: 300px;
		border: 1px solid #ccc;
		padding: 10px;
		overflow-y: auto;
		background-color: #fff;
	}
</style>