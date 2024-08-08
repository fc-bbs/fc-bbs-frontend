<template>
	<view class="page">
		<!-- 导航栏 -->
		<u-navbar placeholder
		 ref="navbar"
		:safeAreaInsetTop="true"
		>
			<view slot="left" class="" @click="goBack()">
				<u-icon name="arrow-left" size="20"></u-icon>
			</view>
			<view slot="center" class="nav-center">
				猪猪卡
			</view>
		</u-navbar>
		<view class="main_area">
			<view id="header_area">
				<image id="header_image" :src="avatar_url"/>
				<view id="header_text">
					<text id="header_text_up">{{user_name}}</text>
					<text id="header_text_down">当前积分：{{point}}</text>
				</view>
			</view>
			
			<!-- 二维码 -->
			<view id="qrimg_container">
				<view id="qrimg">
					<tki-qrcode
					ref="qrcode"
					:cid="cid"
					:val="qrcode_val"
					size="400"
					:show="show_qrcode"
					:onval="true"
					loadingText="正在加载二维码" />
				</view>
			</view>
			<text id="rdm">*商家扫描二维码，进行积分累计。</text>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				user_name: "您未登录",
				point: "结算ing",
				avatar_url: "",
				
				cid: "as",
				qrcode_val: null,
				show_qrcode: false
			}
		},
		async onLoad() {
			await this.findUserById()
			await this.loadQrcode()
		},
		methods: {
			goBack() {
				uni.navigateBack({
					delta: 1
				})
			},
			async findUserById(){
				// var userParam = {
				// 	userId : '001'
				// }
				// that.$u.post("/user/findUserById")
				let resp = await this.$u.get("/user/findUserByIdUnChecked")
				this.user_name = resp.data.nickName;
				this.avatar_url = resp.data.avatarUrl;
			},
			async loadQrcode() {
				let resp = await this.$u.get("/card_qrcode/get_qrcode")
				this.qrcode_val = JSON.stringify(resp.data)
				this.show_qrcode = true
			}
		}
	}
</script>

<style>
.page {
	background: linear-gradient( 268deg, rgba(255,229,254,0.26) 19%, rgba(194,252,254,0.37) 58%), #FFFFFF;;
	background-size: 100% 100%;
	min-height: 100vh;
	padding: 0; 
	border: 0;
	margin: 0;
	display: flex;
	justify-content: center;
	align-items: center;
}
.main_area {
	background-color: white;
	width: 684rpx;
	height: 840rpx;
	border-radius: 20rpx 20rpx 20rpx 20rpx;
}
.nav-center {
	width: 108rpx;
	height: 50rpx;
	font-family: PingFang SC, PingFang SC;
	font-weight: 800;
	font-size: 36rpx;
	color: #3D3D3D;
	line-height: 50rpx;
	text-align: left;
	font-style: normal;
	text-transform: none;
}

#header_area {
	width: 328rpx;
	height: 96rpx;
	margin: 48rpx 0 0 104rpx;
	display: flex;
	justify-content: space-between;
}

#header_image {
	height: 96rpx;
	width: 96rpx;
	border-radius: 50%;
}

#header_text {
	width: 192rpx;
	height: 96rpx;
	display: flex;
	flex-direction: column;
}

#header_text_up {
	width: 192rpx;
	height: 44rpx;
	font-family: PingFang SC, PingFang SC;
	font-weight: 600;
	font-size: 32rpx;
	color: #3D3D3D;
	line-height: 44rpx;
	text-align: left;
	font-style: normal;
	text-transform: none;
}

#header_text_down {
	width: 186rpx;
	height: 34rpx;
	font-family: PingFang SC, PingFang SC;
	font-weight: 400;
	font-size: 20rpx;
	color: #3D3D3D;
	line-height: 34rpx;
	text-align: left;
	font-style: normal;
	text-transform: none;
}

#qrimg_container {
	width: 478rpx;
	height: 478rpx;
	padding-top: 36rpx;
	padding-left: 104rpx;
	display: flex;
	justify-content: center;
	align-items: center;
}

#rdm {
	width: 310rpx;
	height: 28rpx;
	font-family: PingFang SC, PingFang SC;
	font-weight: 400;
	font-size: 20rpx;
	color: #3D3D3D;
	line-height: 28rpx;
	text-align: left;
	font-style: normal;
	text-transform: none;
	padding-top: 40rpx;
	padding-left: 188rpx;
}
</style>
