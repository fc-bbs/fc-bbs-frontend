<template>
	<view>
		<view>正在跳转到： {{route_path}}</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				route_path: ""
			}
		},
		async onLoad(options) {
			try {
				let url = await this.$u.get(`/customrouter/${options.route_key}`)
				console.log(url)
				url = url.data.routePath
				console.log(`Going to ${url}`)
				this.route_path = url
				let res = await uni.switchTab({
					url
				})
				if (!(res[0] == null )) {
					uni.redirectTo({
						url
					})
				}
			} catch(err) {
				console.log(err)
				console.log(`Error when redirecting`)
			}
		},
		methods: {
			
		}
	}
</script>

<style>

</style>
