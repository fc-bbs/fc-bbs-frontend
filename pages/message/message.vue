<template>
	
	<view class="message">
		<!-- 小程序导航栏 -->
		<!-- #ifdef MP-WEIXIN -->
		<u-navbar placeholder 
		 ref="navbar"
		:safeAreaInsetTop="true"
		>
			<view slot="left" class="" @click="goBackHome()">
			</view>
			<view slot="center" class="nav-center">
				消息
			</view>
		</u-navbar>
		<!-- #endif -->
		
		<view class="top-space">
			
		</view>

			<view class="message-part">
				<scroll-view :scroll-top="0"
				scroll-y="true" 
				class="scroll-Y"
				show-scrollbar="true"
				:refresher-enabled="enableRefresher"
				:refresher-triggered="triggered"
				@refresherrefresh="scrollRefresh"
				@scrolltolower="nextPage"
				@scroll="scrollOfview"
				@bindscrolltoupper="scrollToTop"
				>
					<view class="message-list" v-for="(message, index) in messageList" :key="index">
						 
						 <u-swipe-action :autoClose="true">
							 <u-swipe-action-item :options="options1" @click="deleteMessage(index)"  >
								<view class="message-content" @click="goToDetail(message)">
									<view class="message-user-avatar">
										<image class="img-header mr-10" :src="getUserAvatar(message.userAvatarUrl)" mode="aspectFill" lazy-load @click.stop="goSomeoneDetail(message.userId)"
											></image>
									</view>
									<view class="message-content-right">
										<view class="message-user-nickName justify-between" @click.stop="goSomeoneDetail(message.userId)">
											{{message.userNickName}}
											<view class="text-gray-500 ml-10 message-time">
												{{getTime(message.createTime)}}
											</view>
										</view>
										<view class="message-text-content">
											{{message.content}}
										</view>
										
									</view>
								<!-- 	<view style="margin-left: auto; padding-right: 36rpx;align-self: center;" v-if="message.state=='unRead'">
									未读
									</view>
									<view style="margin-left: auto; padding-right: 36rpx;align-self: center;" v-if="message.state=='hasRead'">
									已读
									</view> -->
								</view>
							</u-swipe-action-item>
						</u-swipe-action>
					</view>
					<view class="loadmore-part">
						<u-loadmore :status="loadStatus"></u-loadmore>
					</view>
				</scroll-view>
				
			
			</view>
		
		<u-toast ref="uToast"></u-toast>
	</view>
</template>

<script>

	export default {
		data() {
			return {
				enableRefresher:true,
				old: { scrollTop: 0 },
				triggered: false,
				scrTop: 0,
				loadStatus: 'loadmore',
				messageList:[],
				pageNum: 1,
				options1: [{
					text: '删除',
					style: {
						backgroundColor: '#ff0000',
					}
				}]
			}
		},
		onPageScroll(event) {
			var that=this;
		    // 获取滚动的距离
		    const scrollTop = event.scrollTop;
			
		    if(scrollTop>0){
		    	that.enableRefresher=false
		    }else{
		    	that.enableRefresher=true
		    }
		    const navbarInstance = this.$refs.navbar;
		    // 根据滚动距离动态改变颜色
		    if (scrollTop > 20) {
		      // 滚动超过100时改变为其他颜色
				if (navbarInstance && navbarInstance.changeColors) {
		            navbarInstance.changeColors();
		          }
			  // console.log("dwadawda")
		    } else {
		      // 滚动未超过100时保持透明
		      if (navbarInstance && navbarInstance.changeColors) {
		          navbarInstance.recoverColors();
		        }
		    }
		  },
		// 监听下拉动作
		onPullDownRefresh() {
			// 下拉刷新
			this.refreshData();
			setTimeout(() => {
				//结束下拉刷新
			  uni.stopPullDownRefresh ();
			}, 100);
		},
		onReachBottom() {
			this.nextPage();
		},

		onShow(){
			// uni.disableScorll()
			this.refreshData();
			this.removeBadge();
		},
		
		methods: {
			scrollOfview(event){
				var that=this
				var scrollTop = event.detail.scrollTop
				// console.log(scrollTop)
				if(scrollTop>10){
					that.enableRefresher=false
				}else{
					
					that.enableRefresher=true
					uni.pageScrollTo({
						scrollTop:0,   // 滚动到页面的目标位置  这个是滚动到顶部, 0 
						duration:300  // 滚动动画的时长
					})
				}
			},
			getTime(data){
				return this.sumAge(data);
			},
			sumAge(data){
				if (!data) {
						return '';  // 或者您希望的默认值
					}
				let dateBegin = new Date(data.replace(/-/g, "/"));
				
				let dateEnd = new Date();//获取当前时间
				let dateDiff = dateEnd.getTime() - dateBegin.getTime();//时间差的毫秒数
				let dayDiff = Math.floor(dateDiff / (24 * 3600 * 1000));//计算出相差天数
				let leave1=dateDiff%(24*3600*1000)    //计算天数后剩余的毫秒数
				let hours=Math.floor(leave1/(3600*1000))//计算出小时数
				//计算相差分钟数
				let leave2=leave1%(3600*1000)    //计算小时数后剩余的毫秒数
				let minutes=Math.floor(leave2/(60*1000))//计算相差分钟数
				//计算相差秒数
				let leave3=leave2%(60*1000)      //计算分钟数后剩余的毫秒数
				let seconds=Math.round(leave3/1000)
				
				//1.8日修改，增加时间判断。
				if(dayDiff>=1){
					return dayDiff+"天前";
				}
				else if(hours>=1){
					return hours+"小时前";
				}
				else{
					return minutes+"分钟前";
				}
				
			},
			deleteMessage(index){
				var that = this;
				console.log(index)
				this.$u.post('/message/deleteMessage',{
					messageId:that.messageList[index].id,
				}).then(res=>{
					that.refreshData();
					this.$refs.uToast.show({
						type: 'success',
						title: '操作通知',
						message: "删除成功",
						iconUrl: 'https://cdn.uviewui.com/uview/demo/toast/success.png',
						duration:500
					})
				
				})
			},
			scrollToTop(){
				console.log("scccawc")
				
			},
			scrollRefresh(){
				// if(this.old.scrollTop>100){
				// 	console.log("不刷新")
				// 	return;
				// }
				this.triggered= true;
				setTimeout(() => {
				    this.triggered = false;
				}, 500)
				this.refreshData();
				
			},
			nextPage() {
				if (this.loadStatus == 'nomore') {
					return;
				}
				this.pageNum = this.pageNum + 1;
				this.findLatestMessageByPage();
			},
			refreshData() {
				this.pageNum = 1;
				this.loadStatus = 'loading';
				this.findLatestMessageByPage();
			},
			findLatestMessageByPage(){
				var that = this;
				if (that.pageNum == 1) {
					that.messageList = [];
				}
				var queryParam = {
					pageSize: 10,
					pageNum: that.pageNum,		
				};
				that.loadStatus = 'loading';
				this.$u.get('/message/findLatestMessageByPage', queryParam).then(res => {
					
					var newMessages =  res.data.content;
					var totalPage = res.data.totalPage;
					if (newMessages.length == 0) {
						that.loadStatus = 'nomore';
					}
					if (totalPage == that.pageNum) {
						that.loadStatus = 'nomore';
					}
					var oldMessages = that.messageList;
					for (var i = 0; i < newMessages.length; i++) {
						var flag = true;
						for (var j = 0; j < oldMessages.length; j++) {
							if (newMessages[i].id == oldMessages[j].id) {
								flag = false;
								break;
							}
						}
						if (flag) {
							oldMessages.push(newMessages[i]);
						}
					}
					that.noDataFlag = oldMessages.length == 0;
				});
				
			},
			getUserAvatar(userAvatarUrl) {
				return userAvatarUrl ? userAvatarUrl :
					'/static/img/header/pig.svg';
			},
			goToDetail(message){
				//0他人回复你的帖子
				
				
				if(message.type=='0'){
					console.log("type==0");
					var queryParam={
						messageId:message.id
					}
					this.$u.get('/message/detectMessageEffective', queryParam).then(res => {
						if(res.data==true){
							this.$u.route('pages/home/detail?postMessageId='+message.postMessageId);
						}else{
							this.$refs.uToast.show({
								type: 'error',
								icon: true,
								title: '失败主题',
								message: "该帖子/评论找不到了",
								iconUrl: 'https://cdn.uviewui.com/uview/demo/toast/error.png',
								duration:500
							})
						}
					
					});
				
				
				}else if(message.type=='1'){//1他人回复你的评论
					console.log("type==1");
					var queryParam={
						messageId:message.id
					}
					this.$u.get('/message/detectMessageEffective', queryParam).then(res => {
						if(res.data==true){
							this.$u.route('pages/home/detail-comment?commentId='+message.commentId)
						}else{
							this.$refs.uToast.show({
								type: 'error',
								icon: true,
								title: '失败主题',
								message: "该帖子/评论找不到了",
								iconUrl: 'https://cdn.uviewui.com/uview/demo/toast/error.png',
								duration:500
							})
						}
					
					});
					
					
				}
				else if(message.type=='2'){//2他人回复你的子评论
					console.log("type==2");
					var queryParam={
						messageId:message.id
					}
					this.$u.get('/message/detectMessageEffective', queryParam).then(res => {
						if(res.data==true){
							this.$u.route('pages/home/detail-comment?commentId='+message.commentId)
						}else{
							this.$refs.uToast.show({
								type: 'error',
								icon: true,
								title: '失败主题',
								message: "该帖子/评论找不到了",
								iconUrl: 'https://cdn.uviewui.com/uview/demo/toast/error.png',
								duration:500
							})
						}
					
					});
				}
				else if(message.type=='3'){//帖子审核不通过
					
				}
				else if(message.type=='4'){//帖子被封禁
					
				}
			},
			goSomeoneDetail(userId){
				this.$u.route('/pages/mine/other?userId='+userId);
			},
			removeBadge(){
				uni.removeTabBarBadge({index: 1,});
			},
			// 下拉刷新
			refresh() {
				console.log("下拉");
				setTimeout(() => {
					this.list = []
					// 停止下拉刷新
					uni.stopPullDownRefresh()
				}, 1000)
			},

		}
	}
</script>

<style lang="scss" scoped>
	.message{
		position: absolute;
		font-size: 40rpx;
		font-weight: bold;
		position: absolute;
		height: 100%;
		background:linear-gradient(to right,#ddffff,#F7FBFF,#feeafe);
	}
	.message-part{
		
		position: relative;
		background-color: white;
		height: 90%;
		padding-top: 30rpx;
		border-top-left-radius: 50rpx;
		border-top-right-radius: 50rpx;
		// margin-bottom: 140rpx;
		.message-list{
			// background-color: #00ffff;
			background-color: white;
		}
		.loadmore-part{
			height: 160rpx;
			display: flex;
			align-items: center;
			// background-color: #ddffff;
		}
	}
	.message-content{
		height: 20%;
		display: flex;
		// margin-bottom: 30rpx;
		padding-top: 12rpx;
		padding-bottom: 36rpx;
		padding-left: 26rpx;
		padding-right: 26rpx;
		// background-color: white;
		// background-color: rebeccapurple;
	}
	.scroll-Y {
		// height: 800rpx;
		height:100%;
	}
	.message-user-avatar{
		padding-right: 24rpx;
		// background-color: #ddffff;
		display: flex;
		align-items: center;
	}
	.img-header {
		width: 110rpx;
		height: 110rpx;
		border-radius: 100%;
		// background-color: #ddffff;
		// margin-left: 10rpx;
		// margin-top: 10rpx;
	}
	.message-content-right{
		// background-color: #feeafe;
		display: flex;
		flex-direction: column;
		// align-items: center;
		justify-content: center;
		// background-color: #ddffff;
		width: 80%;
	}
	.message-user-nickName{
		display: flex;
		align-items: center;
		// justify-content: ;
		// background-color: #feeafe;
		font-size: 32rpx;
		letter-spacing: 3rpx;
	}
	.message-time{
		font-size: 24rpx;
	}
	.message-text-content{
		// background-color: #00f8ff;
		font-size: 28rpx;
		font-weight: 200;
		color: #9c9b9b;
		overflow: hidden; /* 隐藏超出容器的内容 */
		white-space: nowrap; /* 不换行 */
		text-overflow: ellipsis; /* 显示省略号 */
		width: 100%; /* 让宽度自适应内容 */
		// min-width: 0; /* 设置最小宽度为0，以便在内容超出时收缩宽度 */
		// max-width: 70%; /* 设置最大宽度为20% */
		// white-space:nowrap;
	}
	.top-space{
		padding-right: 750rpx;
		padding-bottom: 36rpx;
	}
		
	
</style>
