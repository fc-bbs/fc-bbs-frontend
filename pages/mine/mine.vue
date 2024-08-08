<template>
		<view class="page">
			<!-- 小程序导航栏 -->
			<!-- #ifdef MP-WEIXIN -->
			<u-navbar placeholder
			 ref="navbar"
			:safeAreaInsetTop="true"
			>
				<view slot="left" class="" @click="goBackHome()">
					<!-- <u-icon name="arrow-left" size="20"></u-icon> -->
				</view>
				<view slot="center" class="nav-center">
					<!-- 帖子详情 -->
				</view>
			</u-navbar>
			<!-- #endif -->
			<view v-show="role == '1' " class="avatar-bar" >
				
				<view class="avatar-state " @click="goSetting()">
					<view style="margin-left: 50rpx; ">
						<image :src="avatarUrl" mode="aspectFill" class="avatar-image"></image>
					</view>
					<view class="state  flex flex-row justify-between">
						<view class="">
							<view class="nick-name "> {{userName}}</view>
							<view class="college-name ">{{userSchool}}</view>
						</view>
						<view class=" flex justify-center" >
							<u-icon name="arrow-right" size="20"></u-icon>
						</view>
					</view>
				</view>

				<view class="my-state">
					<view class="my-bar ">
						<view class="iconPart" @click="goMyWhiteboard()">
							<view class="iconStyle">
								<image src="../../static/img/icon/post.png" style="height: 70rpx;width: 70rpx; " mode="aspectFill"></image>
								<view class="icon-textStyle mt-20">我的帖子</view>
							</view>
						</view>
						<view class="iconPart" @click="goMySubscibe()">
							<view class="iconStyle" >
								<image src="../../static/img/icon/focus.png" style="height: 70rpx;width: 70rpx; " mode="aspectFill"></image>
								<view class="icon-textStyle mt-20">我的关注</view>
							</view>
						</view>
						<view class="iconPart" @click="goMyFavorites()">
							<view class="iconStyle">
								<image src="../../static/img/icon/collection.png" style="height: 70rpx;width: 70rpx; " mode="aspectFill"></image>
								<view class="icon-textStyle mt-20">我的收藏</view>
							</view>
						</view>
						<view class="iconPart" @click="goMessage()">
							<view class="iconStyle relative">
								
								<image src="../../static/img/icon/message.png" style="height: 70rpx;width: 70rpx;" mode="aspectFill"></image>
								
								<view class="icon-textStyle mt-20">我的消息</view>
								<view v-if="messageNumber>0">
								<u-badge :absolute="true" type="error"  :is-dot="true" :offset="[1,3]" ></u-badge>
								</view>
								
								
								
							</view>
							
						</view>
						
						<!-- <view class="" style="height: 100rpx;width: 100rpx;background-color: wheat;position: relative;"> -->
							<!-- <u-badge :absolute="true" :offset="[20,20]" type="error"  :is-dot="true"></u-badge> -->
							
						<!-- </view> -->
					</view>
				</view>
				
			</view>
			
			<view v-if="role == '0'" class="tourist-avatar-bar">
				
				<view class="tourist-state">
					<view class="tourist-nickname"> 南工大的论坛游客</view>
					<view class="tourist-certify">认证论坛账号，获得完整功能 ></view>
				</view>
				
				<view class="tourist-avatar">
					<image src="https://njtechbbs-1323464555.cos.ap-nanjing.myqcloud.com/test%2F20240122165354__4339a086c9b59e93.jpg" mode="aspectFill" class="tourist-avatar-image"></image>
				</view>
				
			</view>
				
			
			
		
		
			<view class="tools-bar">
				<view class="tools-title">校园工具</view>
					<view class="tools">
						<view style="height: 100rpx;width: 100rpx;" @click="goGroup()">
							<view style="display: flex;flex-direction: column;justify-content: center;align-items: center;">
								<image src="../../static/img/icon/joinus.png" style="height: 70rpx;width: 70rpx; " mode="aspectFill"></image>
								<view class="tools-textStyle">加入社群</view>
							</view>
						</view>
						<view style="height: 100rpx;width: 100rpx;"@click="goOfficialAccount()">
							<view style="display: flex;flex-direction: column;justify-content: center;align-items: center;">
								<image src="../../static/img/icon/community.png" style="height: 70rpx;width: 70rpx; " mode="aspectFill"></image>
								<view class="tools-textStyle">公众号</view>
							</view>
						</view>
						
					<!-- 	<view style="height: 100rpx;width: 100rpx;">
							<view style="display: flex;flex-direction: column;justify-content: center;align-items: center;">
								<image src="../../static/img/icon/office.png" style="height: 70rpx;width: 70rpx; " mode="aspectFill"></image>
								<view class="tools-textStyle">公文通</view>
							</view>
						</view> -->
			<!-- 			<view style="height: 100rpx;width: 100rpx;">
							<view style="display: flex;flex-direction: column;justify-content: center;align-items: center;">
								<image src="../../static/img/icon/schoolmap.png" style="height: 70rpx;width: 70rpx; " mode="aspectFill"></image>
								<view class="tools-textStyle">校园地图</view>
							</view>
						</view> -->
						
				<!-- 		<view style="height: 100rpx;width: 100rpx;">
							<view style="display: flex;flex-direction: column;justify-content: center;align-items: center;">
								<image src="../../static/img/icon/table.png" style="height: 70rpx;width: 70rpx; " mode="aspectFill"></image>
								<view class="tools-textStyle">课表推送</view>
							</view>
						</view> -->
					<!-- 	<view style="height: 100rpx;width: 100rpx;">
							<view style="display: flex;flex-direction: column;justify-content: center;align-items: center;">
								<image src="../../static/img/icon/calender.png" style="height: 70rpx;width: 70rpx; " mode="aspectFill"></image>
								<view class="tools-textStyle">考试查询</view>
							</view>
						</view -->
						
					<!-- 	<view style="height: 100rpx;width: 100rpx;">
							<view style="display: flex;flex-direction: column;justify-content: center;align-items: center;">
								<image src="../../static/img/icon/train.png" style="height: 70rpx;width: 70rpx; " mode="aspectFill"></image>
								<view class="tools-textStyle">培养方案</view>
							</view>
						</view> -->
					<!-- 	<view style="height: 100rpx;width: 100rpx;"@click="signout()">
							<view style="display: flex;flex-direction: column;justify-content: center;align-items: center;">
								<image src="../../static/img/icon/addressbook.png" style="height: 70rpx;width: 70rpx; " mode="aspectFill"></image>
								<view class="tools-textStyle">下线</view>
							</view>
						</view> -->
						<view style="height: 100rpx;width: 100rpx;"@click="contactUs()">
							<view style="display: flex;flex-direction: column;justify-content: center;align-items: center;">
								<image src="../../static/img/icon/addressbook.png" style="height: 70rpx;width: 70rpx; " mode="aspectFill"></image>
								<view class="tools-textStyle">联系我们</view>
							</view>
						</view>
						<view style="height: 100rpx;width: 100rpx;"@click="goVipCard()">
							<view style="display: flex;flex-direction: column;justify-content: center;align-items: center;">
								<image src="/static/img/icon/vipCard.png" style="height: 70rpx;width: 70rpx; " mode="aspectFit"></image>
								<view class="tools-textStyle">猪猪卡</view>
							</view>
						</view>
					<!-- 	<view style="height: 100rpx;width: 100rpx;"@click="signout()">
								<image src="../../static/img/icon/addressbook.png" style="height: 70rpx;width: 70rpx; " mode="aspectFill"></image>
								<view class="tools-textStyle">退出登录</view>
							</view>
						</view> -->
						<view style="height: 100rpx;width: 100rpx;">
							<view style="display: flex;flex-direction: column;justify-content: center;align-items: center;">
								<image src="../../static/img/icon/searchscore.png" style="height: 70rpx;width: 70rpx; " mode="aspectFill"></image>
								<view class="tools-textStyle">敬请期待</view>
							</view>
						</view>
						<view style="height: 100rpx;width: 100rpx;" @click="goSetting()">
							<view style="display: flex;flex-direction: column;justify-content: center;align-items: center;">
								<image src="../../static/img/icon/setting.png" style="height: 70rpx;width: 70rpx; " mode="aspectFill"></image>
								<view class="tools-textStyle">设置</view>
							</view>
						</view>
						<view style="height: 100rpx;width: 100rpx;" @click="goScan()" v-if="role == '2'">
								<view style="display: flex;flex-direction: column;justify-content: center;align-items: center;">
									<image src="../../static/img/icon/scan.png" style="height: 70rpx;width: 70rpx; " mode="aspectFill"></image>
									<view class="tools-textStyle">扫一扫</view>
								</view>
							</view>
						</view>
					</view>
				
				
			</view>
			
			
			<!-- <view class="bottom-content">
				<view style="font-size: 32rpx;font-weight:bolder;color: #2962E4;"> 清缓存重启</view>
				<view style="font-size: 32rpx;font-weight:bold;">|</view>
				<view style="font-size: 32rpx;font-weight:bold;color: #3262E7;">关于我们</view>
				<view style="font-size: 32rpx;font-weight:bold;">|</view>
				<view style="font-size: 32rpx;">联系我们</view>
			</view> -->

		</view>
		
	
</template>

<script>
	export default {
		data() {
			return {
				userName:'',
				postNumber:'',
				commentNumber:'',
				avatarUrl:'',
				collegeUrl:'',
				registerationTime:'',
				userSchool:'',
				role:'',
				messageNumber:0,
			}
		},
		// 监听导航栏按钮点击
		onNavigationBarButtonTap() {
			this.goSet()
		},
		onLoad() {
			this.findUserById();
		},
		onShow(){
			this.getUnreadMessageNumber();
		},
		methods: {
			goOfficialAccount(){
				uni.navigateTo({
					url:'/pages/mine/official-account'
				})
			},
			goGroup(){
				uni.navigateTo({
					url:'/pages/mine/group'
				})
			},
			contactUs(){
				uni.navigateTo({
					url:'/pages/mine/contact-us'
				})
			},
			goVipCard() {
				uni.navigateTo({
					url:'/pages/mine/vipCard/vipCard'
				})
			},
			goMySubscibe(){
				uni.navigateTo({
					url:'/pages/mine/my-subscribe'
				})
			},
			goMyFavorites(){
				uni.navigateTo({
					url:'/pages/mine/my-favorites'
				})
			},
			goMessage(){
				uni.switchTab({
				  url: '/pages/message/message'
				});
				// this.$u.route('/pages/message/message')
			},
			goSetting(){
				this.$u.get("/user/isLogin").then(res=>{
					if(res.data==true){
						uni.navigateTo({
							url:'/pages/mine/setting'
						})
					}
					else{
						uni.removeStorageSync('tokenName');
						uni.showModal({
							title: '提示',
							content: '您还未登录，是否一键登录',
							success: function (res) {
								if (res.confirm) {
									uni.navigateTo({
											url: "../mine/login"
										});
								} else if (res.cancel) {
									
								}
							}
						});
					}
				})
				
			},
			goScan() {
				uni.scanCode({
					success(data) {
						let result = JSON.parse(data.result)
						uni.navigateTo({
							url: `/pages/mine/vipCard/storeScan/storeScan?uuid=${result.orderUuid}&qrcode=${result.qrcodeString}`
						})
					}
				})
			},
			goMyWhiteboard(){
				uni.navigateTo({
					url:'/pages/mine/my-whiteboard'
				})
			},
			
			
			findUserById(){
				var that = this;
				// var userParam = {
				// 	userId : '001'
				// }
				// that.$u.post("/user/findUserById")
				that.$u.get("/user/findUserById").then(res=>{
					that.role = res.data.role;
					that.userName = res.data.nickName;
					that.userSchool = res.data.userSchool;
					that.avatarUrl = res.data.avatarUrl;
				})
			},
			signout(){
				var that = this;
				this.$u.get("/user/signOut").then(res=>{
						uni.showToast({
						    title: '退出成功',
						    duration: 1000
						});
						setTimeout(() => {
						      
						        uni.navigateTo({
						        	url: '../mine/login'
						        });
						    }, 1000); // 延迟时间与 Toast 提示持续时间保持一致
							
							
				})
			},
			getUnreadMessageNumber(){
				var that = this;
				this.$u.get('/message/getUnreadMessageNumber').then(res => {
					var messageNumber = res.data;
					
					if(messageNumber>0){
						uni.setTabBarBadge({
							index: 1,
							text: messageNumber.toString(),
						});
						that.messageNumber = messageNumber;
					}else{
						that.messageNumber=0;
						uni.removeTabBarBadge({index: 1,});
					}
					
				});
			},
		},
		
		
	}
</script>

<style lang="scss" scoped>
	
	.page{
			position: absolute;
			// height: 100%;
			// background-color: #F4F4F6;
			background:linear-gradient(to top right,#cfffff,#F7FBFF,#fef6fe);
		}

	.tourist-avatar-bar{
		margin-top :190rpx;
		margin-left: 20rpx;
		margin-right: 20rpx;
		height: 200rpx;
		background-color: white;
		border-radius: 30rpx;
		display: flex;
		
	}
	
	.tourist-avatar{
		// background-color: black;
		// margin-left: 160rpx;
		margin-right: 10rpx;
		// background-color: #6E6E6E;
		
	}


	.avatar-state{
		// margin-top: 90rpx;
		display: flex;
		justify-content: flex-start;
		align-items: center;
		
	}
	
	.avatar-bar{
		// box-sizing: border-box;
		// background-color: white;
		// padding-top: 190rpx;
		// margin-left: 20rpx;
		// margin-right: 20rpx;
		// height: 500rpx;
		// border-radius: 30rpx
		// box-shadow:10rpx 10rpx 5rpx #E9EEF4;
		// box-shadow: 1px 1px 2px 2px rgba(0, 0, 0, 0.1);
		// margin-top: 150rpx;
		width: 100%;
		height: 350rpx;
		// display: flex;
		// flex-direction: column;
		// align-items: center;
		// justify-content: center;
		// background:linear-gradient(to top right,#ECFDFF,#F7FBFF,#fff);
		
	}
	
	.state{
		width: 70%;
		// background-color: black;
	}
	
	.tourist-state{
		width: 400rpx;
		// background-color: #6E6E6E;
	}
	
	.avatar-image{
		width: 150rpx;
		height: 150rpx;
		border-radius: 50%;
		// border-style: solid;
		// border-color: #FEFEFE;
		// position: relative;
		// top: -50rpx;
		// right: 60rpx;
		
	}
	
	.tourist-avatar-image{
		width: 150rpx;
		height: 150rpx;
		border-radius: 50%;
		border-style: solid;
		border-color: #FEFEFE;
		position: relative;
		top: -50rpx;
		right: -60rpx;
	}
	
	
	.nick-name{
		position: relative;
		left: 10rpx;
		font-size: 38rpx;
		// padding-left: 40rpx;
		// padding-top: 40rpx;
		font-weight: bolder;
		// background-color: rebeccapurple;
		height: 50%;
		// display: flex;
		// text-align: center;
	}
	.college-name{
		position: relative;
		// margin-top: 20rpx;
		// margin-left: 40rpx;
		color: #6E6E6E;
		// background-color: red;
		height: 50%;
		letter-spacing: 2rpx;
		font-size: 28rpx;
		top: 10rpx;
		left: 10rpx;
	}
	
	.tourist-nickname{
		font-size: 38rpx;
		padding-left: 40rpx;
		padding-top: 40rpx;
		font-weight: bolder;
		// background-color: black;
	}
	
	.tourist-certify{
		// font-family: Cambria, Cochin, Georgia, Times, 'Times New Roman', serif;
		font-size: 28rpx;
		color: #6E6E6E;
		margin-top: 45rpx;
		margin-left: 35rpx;
		width: 400rpx;
		// font-family: Verdana, Geneva, Tahoma, sans-serif;
		// letter-spacing: px;
		// background-color: #F4F4F6;
	}
	
	
	
	.my-state{
		margin-top: 25rpx;
		height: 60%;
		display: flex;
		justify-content: center;
		flex-direction: column;
	}
	
	
	.my-bar{
		display: flex;
		justify-content: center;
		align-items:center;
		gap: 70rpx;
		.iconStyle{
			display: flex;
			flex-direction: column;
			justify-content: center;
			align-items: center;
			// background-color: rebeccapurple;
		}
		.iconPart{
			height: 150rpx;
			width: 100rpx;
			// background-color: red;
		}
		.icon-textStyle{
			color: #a8b8c6;
		}
	}
	
	.my{
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
	}
	
	.tools-bar{
		
		background-color: white;
		margin-top: 30rpx;
		// margin-left: 20rpx;
		// margin-right: 20rpx;
		width: 100%;
		height: 100%;
		// border-radius: 30rpx;
		.tools-textStyle{
			font-weight: 200;
			margin-top: 10rpx;
		}
	}
	
	.tools-title{
		font-size: large;
		font-weight: bolder;
		padding-left: 40rpx;
		padding-top: 20rpx;
		
		
	}
	
	.tools{
		display: flex;
		flex-wrap: wrap;
		justify-content: flex-start;
		margin-left: 80rpx;
		margin-top: 50rpx;
		gap: 70rpx;
	}
	
	.bottom-content{
		margin-top: 80rpx;
		// background-color: white;
		margin-left: 20rpx;
		margin-right: 20rpx;
		// padding-left: 100rpx;
		border-radius: 30rpx;
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 14rpx;
		letter-spacing: -1px;
	}
	.badge{
		position: absolute;
		top:50rpx;
		right: -30rpx;
	}
	
</style>
