<template>
	<view class="subscribe-page" :style="{
				height: caculateHeight(),
			}">
	<!-- <view class="subscribe-page"> -->
		<!-- #ifdef MP-WEIXIN -->
		<u-navbar placeholder
		 ref="navbar"
		:safeAreaInsetTop="true"
		>
			<view slot="left" class="" @click="goBack()">
				<u-icon name="arrow-left" size="20"></u-icon>
			</view>
			<view slot="center" class="nav-center">
				我的关注
			</view>
		</u-navbar>
		<!-- #endif -->
		<view class="subscribe-part" :style="{
				height: caculateHeight(),
			}">
			<view class="" style="width: 50%;">
				<u-tabs  class=""
				ref="tabs" @change="change" :list="list" :current="current"
					lineColor="#ffffff" 
					:activeStyle="{color:'#000000',fontSize: '34rpx',fontWeight:'500', lineHeight: 'normal'}" 
					:inactiveStyle="{color:'#909399',fontWeight:'500',fontSize: '32rpx', lineHeight: 'normal'}" lineWidth="30"
					:scrollable="false">
				</u-tabs>
			</view>
			
			
			<view class="" style="width: 100%;" v-if="current == 0">
				<view class="subscribe-content"  v-for="(subscriber, index) in subscribeList" :key="index">
					<view class="" style="display: flex; align-items: center; margin-top: 20rpx;" >
						<view >
							<image class="avatar-image" :src="getSubscribeAvatar(subscriber)" mode="aspectFill" lazy-load
							@click.stop="goSomeoneDetail(index)"></image>
							
						</view>
						<view class="bg-white" style="display: flex;flex-direction: column;margin-left: 30rpx;width: 50%;gap: 10rpx;">
							<view class="subscribe-name">{{subscriber.subscribeName}}</view>
							<view class="subscribe-signature" v-if="subscriber.subscribeSignature!=null">{{subscriber.subscribeSignature}}</view>
							<view class="subscribe-signature" v-if="subscriber.subscribeSignature==null">他还没有什么签名</view>
						
						</view>
						
						<view class="subscribeBtn-part" v-if="subscriber.subscribeFlag == false">
							<view class="subscribe-btn" @click="updateSubscribeState(index)" >+关注</view>
						</view>
						<view class="subscribeBtn-part" v-else-if="subscriber.subscribeFlag == true">
							<view class="subscribe-btn"  @click="updateSubscribeState(index)" >已关注</view>
						</view>
						
					</view>
				</view>
				<u-loadmore :status="loadStatus"></u-loadmore>
			</view>
			
			<view style="width: 100%;" v-if="current == 1">
				<view class="subscribe-content"  v-for="(fan, index) in fansList" :key="index">
					<view style="display: flex; align-items: center; margin-top: 20rpx;" >
						<view >
							
							<image class="avatar-image" :src="getFansAvatar(fan)"mode="aspectFill" lazy-load
								@click.stop="goSomeoneDetail(index)"></image>
						</view>
						<view style="display: flex;flex-direction: column;margin-left: 30rpx;width: 400rpx;gap: 10rpx;">
							<view class="subscribe-name">{{fan.fansName}}</view>
							<view class="subscribe-signature" v-if="fan.fansSignature!=null">{{fan.fansSignature}}</view>
							<view class="subscribe-signature" v-if="fan.fansSignature==null">他还没有什么签名</view>
						</view>
						
					</view>
					
				</view>
				<u-loadmore :status="loadStatus"></u-loadmore>
			</view>
		</view>
		
		
		<!-- <u-divider lineColor="#c8c8c8"></u-divider> -->
		
		
		
		
		
	</view>
</template>

<script>
	export default {
		data() {
			return {
				list:[{
					name:'关注',
				},
				{
					name:'粉丝',
				}
				],
				
				subscribeList:[],
				fansList:[],
				current:0,
				loadStatus: 'loading',
				noDataFlag: false,
				pageNum : 1,
				
				
			}
		},
		// mounted() {
		//     this.caculateHeight();
		// },
		methods: {
			caculateHeight(){
				if(this.current==0){
					// console.log(0)
					if(this.subscribeList.length<=8){
						// console.log("0高度改变100%")
						return '100%';
					}else{
						// console.log("0高度改变auto")
						return 'auto';
					}
				}
				if(this.current==1){
					// console.log(1)
					if(this.fansList.length<=8){
						// console.log("1高度改变100%")
						return '100%';
						// return 'auto';
					}else{
						// console.log("1高度改变auto")
						return 'auto';
					}
				}
				
			},
			onPageScroll(event) {
			    // 获取滚动的距离
			    const scrollTop = event.scrollTop;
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
			goBack(){
				uni.navigateBack({
				    delta: 1 // 返回上一个页面，可以根据需要调整 delta 的值
				  });
			},
			change(index) {
				this.current = index.index;
				
				this.refreshData();
				
			},
			
			getSubscribeAvatar(subscriber) {
				return subscriber.subscribeAvatarUrl ? subscriber.subscribeAvatarUrl :
					'/static/img/header/pig.svg';
			},
			
			getFansAvatar(fan) {
				return fan.fansAvatarUrl ? fan.fansAvatarUrl :
					'/static/img/header/pig.svg';
			},
			
			findAllSubscribe(){
				var that = this;
				var userSubscribeParam = {
					pageSize: 10,
					pageNum : that.pageNum
				};
				if(that.pageNum == 1){
					that.subscribeList = [];
				}
				that.loadStatus = 'loading';
				that.$u.get("/user/findAllUserSubscribe",userSubscribeParam).then(res=>{
					console.log( res.data.content);
					var newPostings = res.data.content;
					var totalPage = res.data.totalPage;
					if (newPostings.length == 0) {
						that.loadStatus = 'nomore';
					}
					else if (totalPage == that.pageNum) {
						that.loadStatus = 'nomore';
					}else{
						that.loadStatus = 'loadmore';
					}
					
					var oldPostings = that.subscribeList;
					for (var i = 0; i < newPostings.length; i++) {
						var flag = true;
						for (var j = 0; j < oldPostings.length; j++) {
							if (newPostings[i].id == oldPostings[j].id) {
								flag = false;
								break;
							}
						}
						if (flag) {
							oldPostings.push(newPostings[i]);
						}
					}
					that.noDataFlag = oldPostings.length == 0;
					// console.log(res.data.content);
				})
			},
			
			findAllFans(){
				var that = this;
				var queryParam = {
					pageSize: 10,
					pageNum : that.pageNum
				}
				if(that.pageNum == 1){
					that.fansList = [];
				}
				that.loadStatus = 'loading';
				that.$u.get("/user/findAllUserFans",queryParam).then(res=>{
					var totalPage = res.data.totalPage;
					var newPostings = res.data.content;
					
					if (newPostings.length == 0) {
						that.loadStatus = 'nomore';
					}
					else if (totalPage == that.pageNum) {
						that.loadStatus = 'nomore';
					}else{
						that.loadStatus = 'loadmore';
					}
					
					var oldPostings = that.fansList;
					for (var i = 0; i < newPostings.length; i++) {
						var flag = true;
						for (var j = 0; j < oldPostings.length; j++) {
							if (newPostings[i].id == oldPostings[j].id) {
								flag = false;
								break;
							}
						}
						if (flag) {
							oldPostings.push(newPostings[i]);
						}
					}
					that.noDataFlag = oldPostings.length == 0;
					
					console.log(res.data.content);
				})
			},
			
			nextPage(){
				if(this.loadStatus == 'nomore'){
					return;
				}
				
				if(this.current == '0'){
					this.pageNum = this.pageNum + 1 ;
					this.findAllSubscribe();
				}
				
				if(this.current == '1'){
					this.pageNum = this.pageNum + 1;
					this.findAllFans();
				}
				
			},
			
			//2.16新增跳转到关注和粉丝的具体界面
			goSomeoneDetail(index){
				var that = this;
				if(that.current == '0'){
					this.$u.route('/pages/mine/other?userId='+this.subscribeList[index].userSubscribeId)
				}
				if(that.current == '1'){
					this.$u.route('/pages/mine/other?userId='+this.fansList[index].userFansId)
				}
			},
			
			updateSubscribeState(index){
				var that = this;
				
				
				var queryParam = {
					userSubscriberId:that.subscribeList[index].userSubscribeId,
					subscribeState:that.subscribeList[index].subscribeFlag
				};
					
				
				this.$u.post("/user/updateSubscribeState",queryParam).then(res=>{
					that.subscribeList[index].subscribeFlag = res.data
				})
			},
			
			refreshData(){
				this.pageNum = 1;
				this.loadStatus = 'loading';
				
				if(this.current == '0'){
					this.findAllSubscribe();
				}
				if(this.current == '1'){
					
					this.findAllFans();
				}
			},
			
		},
		onLoad() {
			this.findAllSubscribe();
		},
		onReachBottom() {
			
			this.nextPage();
		},
		onPageScroll(event) {
		    // 获取滚动的距离
		    const scrollTop = event.scrollTop;
		    const navbarInstance = this.$refs.navbar;
		    // 根据滚动距离动态改变颜色
		    if (scrollTop > 10) {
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
	}
</script>

<style  lang="scss" scoped >
	page{
		
		// width: 100%;
		// height: 100%;
	}
	.subscribe-page{
		background-size: cover;
		background-position: center;
		background-repeat: no-repeat;
		background-image:url(https://njtechbbs-1319318112.cos.ap-nanjing.myqcloud.com/9ff23a5738ec45566db4ff187b0f1194.png);
		// background-size: 100% 100%;
		position: absolute;
		// height: 100%;
		width: 100%;
	}
	.subscribe-content{
		// background-color: black;
		// margin-top: 100rpx;
		// margin-bottom: 100rpx;
		// width: 10rpx;
		// height: 10rpx;
		padding-left: 40rpx;
		padding-right: 40rpx;
		margin-bottom: 40rpx;
		// position: absolute;
		// width: 100%;
		// background-color: red;
		
		// margin-left: 20rpx;
	}
	.nav-center{
		font-size: 38rpx;
		font-weight: 500;
		// width: 90%;
		// height: 100%;
		// background-color: blue;
		display: flex;
		align-items: center;
		position: relative;
	}
	.subscribe-part{
		// margin-top: 20rpx;
		background-color: white;
		// background-color: red;
		border-top-left-radius: 50rpx;
		border-top-right-radius: 50rpx;
		display: flex;
		flex-direction: column;
		// justify-content: center;
		align-items: center;
		padding-bottom: 140rpx;
		// height: 100%;
		// gap: 20rpx;
		width: 100%;
		margin-top: 40rpx;
	}
	
	.avatar-image{
		
		width: 100rpx;
		height: 100rpx;
		border-radius: 50%;
	}
	
	.subscribe-name{
		color: black;
		font-weight: bolder;
		font-size: 28rpx;
	}
	
	.subscribe-signature{
		color: #8e8e8e;
	}
	.subscribeBtn-part{
		width: 20%;
		// height: 100%;
		// height: 200rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		// background-color: rebeccapurple;
	}
	.subscribe-btn{
		display: flex;
		align-items: center;
		justify-content: center;
		// background-color: #E8E8E8;
		// margin-left: 30rpx;
		// margin-right: 30rpx;
		// width: 120rpx; 
		// height: 60rpx;
		color: #8e8e8e;
	}
	
</style>
