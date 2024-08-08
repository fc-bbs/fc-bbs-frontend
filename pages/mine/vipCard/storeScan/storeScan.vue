<template>
	<view>
		
	</view>
</template>

<script>
	export default {
		data() {
			return {
				uuid: "",
				qrcode: ""
			}
		},
		onLoad(options) {
			this.uuid = options.uuid
			this.qrcode = options.qrcode
			console.log({
				"qrcode": this.qrcode,
				"uuid": this.uuid
			})
		},
		methods: {
			
		}
	}
</script>

<style>

</style>
