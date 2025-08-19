<template>
	
	<!-- 我的/登录 -->
	<view style="background:linear-gradient(to right,#ddffff,#F7FBFF,#feeafe);">
		<!-- 小程序导航栏 -->
		<!-- #ifdef MP-WEIXIN -->
		<u-navbar placeholder
		 ref="navbar"
		:safeAreaInsetTop="true"
		>
			<view slot="left" class="">
				<!-- <u-icon name="arrow-left" size="20"></u-icon> -->
			</view>
			<view slot="center" class="nav-center">
				
			</view>
		</u-navbar>
		<!-- #endif -->
		<view class="head">
			<view class="head-title">
				<view class="font-title">登陆</view>
				<view class="font-title">{{appName}}</view>
				
			</view>
			<image :src="getAppAvatarUrl()" style="height: 500rpx;width: 500rpx; " mode="aspectFill" class="img"></image>
		</view>
		<view class="" style="height: 60%;background-color: white;">
			<view class="body-content">
			
				<u-button text="一键登录/注册" color="linear-gradient(to right,#d8fcff,#e3f7ff,#f2f1ff,#fbedfd)"
										:customStyle="{width:'450rpx',height:'100rpx',color:'black',borderRadius:'50rpx'}"
										open-type="getPhoneNumber" @getphonenumber="getPhoneNumber"></u-button>
				
			</view>
			
			
			<view class="flex justify-center" style="width: 100%;">
				<view class="text-center">
					<checkbox-group @change="handleChange">
						<label style="display: flex; align-items: center;justify-content: center;font-size: 20rpx;">
							<checkbox style="transform: scale(0.6)" />
							<view style="color:#B1B1B1 ;">已阅读并同意
								<text style="color: black;" @click="goToServiceContent()">《服务条款》</text>
								和
								<text style="color: black;"@click="goToPrivacy()">《隐私政策》</text>
							</view>
						</label>
					</checkbox-group>
				</view>
				
			</view>
			<view class="flex justify-center" style="width: 100%;color: #b6b6b6;" @click="goToHome()">		
				暂不登录	
			</view>
			<!-- 协议 -->
			
		</view>
		<u-toast ref="uToast"></u-toast>
	</view>
</template>

<script>
	import {loginFn,getPhoneNumberFn} from '@/utils/lib/login.js'
	import WXBizDataCrypt from "@/utils/lib/WXBizDataCrypt.js";
	export default {
		data() {
			return {
				mobile:'',
				appInfo:'',
				getloginPhone:'',
				checkboxValue:'',//用于判断是否勾选
				appAvatarUrl:'',
				appName:'',
			}
		},
		onLoad() {
			var that = this;
			uni.login({
				provider: 'weixin',
				success: res => {
					// console.log("uni.login成功");
					// console.log("res: " + code);
					let code = res.code; // 登录凭证（code）

					this.$u.get('/user/getOpenidAndSessionKey', {code})
					.then(res1 => {
						console.log("获取用户信息成功");
						console.log(res1);
						that.appInfo = res1.data;
					}).catch(err => {
						console.log("获取用户信息失败");
						console.log(err);
					});
				}
			});
			
			this.$u.get("/systemSetting/findAppAvatarUrl").then(res=>{
				this.appAvatarUrl = res.data;
			})
			this.$u.get("/systemSetting/findAppName").then(res=>{
				this.appName = res.data;
			})
		},
		methods: {
			goToHome(){
				uni.reLaunch({
					url:'/pages/home/home'
				})
			},
			goToServiceContent(){
				uni.navigateTo({
					url:'/pages/mine/service-content'
				})
			},
			goToPrivacy(){
				uni.navigateTo({
					url:'/pages/mine/privacy'
				})
			},
			handleChange(e){
				var that = this;
				that.checkboxValue = e.detail.value;
				console.log(that.checkboxValue);
			},
			
			showToast(){
				this.$refs.uToast.show({
					type: 'error',
					icon: true,
					title: '登录失败',
					message: "请勾选用户协议和隐私政策",
					iconUrl: 'none',
					duration:500
				})
			},
			getAppAvatarUrl(){
				return this.appAvatarUrl;
			},
			// 提交登录
			submit() {
				var that=this;
				var queryParam = {
					mobile:that.mobile,
					oid:that.appInfo.openid,
				};
				this.$u.get('/user/doLogin', queryParam).then(res => {
				    var tokenInfo = res.data;
				    uni.setStorageSync('tokenName', tokenInfo.tokenName);
				    uni.setStorageSync('tokenValue', tokenInfo.tokenValue);
				    uni.setStorageSync('accountId', tokenInfo.accountId);
					// console.log("后端给的tokenName:"+tokenInfo.tokenName);
					// console.log("后端给的tokenValue:"+tokenInfo.tokenValue);
					uni.showToast({
						title: '登录成功'
					})
					uni.reLaunch({
						url:'/pages/mine/setting'
					})
				})
			},
		
			getPhoneNumber(e) {  // 在bindgetphonenumber回调中获取code动态令牌
				var that = this;

				if(that.checkboxValue.length === 0) {
     			   return that.showToast();
    			}

				if(e.detail.errMsg !== 'getPhoneNumber:ok') {
        			uni.showToast({
        			    title: '获取手机号失败',
        			    icon: 'none'
        			});
        			return;
    			}

				try {
					console.log(that.appInfo);
        			// 验证appid和sessionKey是否存在
        			if (!that.appInfo?.appid || !that.appInfo?.sessionKey) {
            			console.error('缺少必要的认证数据:', that.appInfo);
            			uni.showToast({
                			title: '登录信息无效，请重试',
                			icon: 'none'
            			});
            			return;
        			}

					console.log(that.appInfo.appid);
					console.log(that.appInfo.sessionKey);

					// encryptedData和iv必须存在
					if (!e.detail.encryptedData || !e.detail.iv) {
						throw new Error('加密数据无效');
					}
				
					// 解密手机号
					const pc = new WXBizDataCrypt(that.appInfo.appid, that.appInfo.sessionKey);
					const phoneData = pc.decryptData(
						e.detail.encryptedData,
						e.detail.iv
					);
				
					// 验证解密后的数据
					if (!phoneData?.phoneNumber) {
						throw new Error('手机号解密失败');
					}
				
					// 设置手机号并继续登录流程
					that.mobile = phoneData.phoneNumber;
					that.submit();

    			} catch (error) {
					console.error('手机号解密失败:', error);
					uni.showToast({
						title: '登录失败，请重试',
						icon: 'none'
					});
    			}

			// if(e.detail.errMsg === 'getPhoneNumber:ok'){
			// 		this.getloginPhone = e.detail  // 解密手机号所需的信息
			// 		this.show = true
			// 	}
			// let pc = new WXBizDataCrypt(that.appInfo.appid,that.appInfo.sessionKey) // 执行解密操作，参数是，小程序appid和上面获取到的session_key秘钥
			// let data = pc.decryptData(that.getloginPhone.encryptedData,that.getloginPhone.iv) // 这里面所需的参数就是上面获取到的了，照填就可以
			// that.mobile = data.phoneNumber;
			// console.log(123123123);
			// if(that.checkboxValue.length == 0){
			// 	that.showToast();
			// }else{
			// 	// this.getPhoneNumber();
			// 	console.log(123);
			// 	this.submit();
			// }
			},
		}
	}
</script>

<style lang="scss" scoped>
	// .login {
	// 	padding-top: 150rpx;

	// 	.login-form {}

	// }
	page{
		background:linear-gradient(to right,#ddffff,#F7FBFF,#feeafe);
	}
	.body-content{
		background-color: white;
		// margin-top: 160rpx;
		padding-top: 160rpx;
		font-weight: bolder;
	}
	
	.font-title{
		font-size: 50rpx;
		font-weight: bolder;
	}
	.head{
		height: 500rpx;
		// background-color: black;
		// background:linear-gradient(to right,#ddffff,#F7FBFF,#feeafe);
		// background-color: rebeccapurple;
	}
	.head-title{
		display: flex;
		flex-direction: column;
		margin-left: 30rpx;
	}
	.img{
		position: relative;
		left: 250rpx;
		top: -130rpx;
		// right: 10rpx;
	}
	.text-center{
		background-color:#FCFCFC ;
		margin-top: 40rpx;
		
		// padding-left: 4rpx;
		padding: 12rpx;
		width: 60%;
		// margin-left: 80rpx;
		border-radius: 25rpx;
	}
	
</style>
