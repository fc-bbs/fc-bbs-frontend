<template>
	<!-- 底部输入框 -->
	<view class="bottom-handle">
		<u-input v-model="content" class="ml-20" type="text" placeholder="请说点悄悄话" confirmType="send" @blur="loseFocus" focus
			@confirm="submit"></u-input>
		<view @click="submit">
			<image src="/static/img/icon/comment.svg" style="width: 45rpx;height: 45rpx;border-radius: 100%;"></image>

			</view>
	</view>
</template>

<script>
	/*
	 * BottomInpu 底部输入框
	 * @description 用于输入文字信息，如：回复消息，发送消息等
	 * @author MrThinco
	 */
	export default {
		data() {
			return {
				content: ''
			}
		},
		methods: {
			// 发送
	
			submit() {
				// 消息不能为空
				const trimmedContent = this.content.trim();
				// 检查去除空格后的内容是否为空
				if (trimmedContent === '') {
					uni.showToast({
						title: '消息不能为空',
						icon: 'none'
					});
					return; // 中断发送操作
				}
				if (this.content === '') return uni.showToast({
					title: '消息不能为空',
					icon: 'none'
				})
				// 发送事件
				this.$emit('submit', this.content)
				// 清空输入框
				this.content = ''
			},
			loseFocus(){
				this.$emit('notShowComment')
				console.log("bottom")
			}
			
		}
	}
</script>

<style lang="scss" scoped>
	.bottom-handle {
		border-top: 2rpx solid $uni-border-color1;
		position: fixed;
		left: 0;
		right: 0;
		bottom: 0;
		height: 85rpx;
		background-color: #fff;
		display: flex;
		align-items: center;

		.send-btn {
			width: 80rpx;
			text-align: center;
		}
	}
</style>
