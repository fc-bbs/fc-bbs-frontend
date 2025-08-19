<template>
	<!-- 首页 -->
	<view class="home" :style="{height: caculateHeight()}">
	<!-- <view class="home"> -->
		
		<!-- 小程序导航栏 -->
		<!-- #ifdef MP-WEIXIN -->
		<u-navbar placeholder
		 ref="navbar"
		:safeAreaInsetTop="true"
		>
			<view slot="left" class="">
				<view class="search-btn flex justify-center items-center bg-white"
				 @click="handleSearch()">
					<u-icon name="search" font-weight="100" color: #848587 size="22"></u-icon>
					<view class="" style="font-size: 30rpx;margin-left: 10rpx;margin-right: 10rpx;">
						|
					</view>
					分区
				</view>
			</view>
			<view slot="center">

				<view class="card-1 ">
					<u-tabs 
					ref="tabs" @change="changeTab" :list="tablist" :current="tabIndex"
						lineColor="#baf8f9" 
						:activeStyle="{color:'#000000',fontSize: '34rpx',fontWeight:'500', lineHeight: 'normal'}" 
						:inactiveStyle="{color:'#909399',fontWeight:'200',fontSize: '32rpx', lineHeight: 'normal'}" lineWidth="20"
						:scrollable="true">
					</u-tabs>
				</view>
			</view>
		</u-navbar>
		
		<!-- #endif -->
		
			
			<u-popup :show="show" :round="10" mode="center"
			:safeAreaInsetBottom="false"
			:customStyle="{width:90+'%',height:70+'%'}">
				<view class="flex items-center justify-center popTop" style="">
					产品用户须知
				</view>
				<view class="" style="height: 90%;width: 100%;">
					<scroll-view
					scroll-y="true"
					class="scroll-user-know"
					catchtouchmove='false'
					>
						<view class="userKnowContentPart" style="">
							<view class="" style="background-color:rgba(0, 0, 0, 0.04);
							padding-left: 40rpx;
							padding-right: 40rpx;
							padding-top: 40rpx;
							padding-bottom: 40rpx;">
								<view class="mb-20 ruleContent-tip" style="font-size: 36rpx;letter-spacing: 2rpx;">
									•论坛使用声明
								</view>
								<view class="">
									<view class="ruleContent">1.发帖前请先阅读论坛规则，遵守相关规定</view>
									<view class="ruleContent">2.发帖内容应当合法、合理、健康、文明，不得发布违法、反动、暴力、色情等内容，否则将面临账号封禁</view>
									<view class="ruleContent">3.发帖时请慎重选择论坛分类，确保帖子内容与所在板块类型相关，若出现恶意污染相关板块内容的行为，平台将根据恶劣程度给予不同时间的账号封禁</view>
									<view class="ruleContent">4.在本产品互动，请遵守校园论坛服务条款，否则您有被拉黑或封禁的风险</view>
									<view class="ruleContent">5.本论坛不强制用户进行登录，可自由浏览帖子、搜索帖子、查看评论等</view>
									<view class="ruleContent">6.当使用一些深入功能如发帖、评论、查看个人帖子、查看收藏帖子、查看我的关注等将会询问用户是否需要进行登录，用户有不选择登录的权力</view>
								</view>
								<view class="mb-20 ruleContent-tip" style="font-size: 36rpx;letter-spacing: 2rpx;">
									•论坛服务声明
								</view>
								<view class="">
									<view class="ruleContent">1.本产品旨在为学生提供吃、穿、住、行、娱乐、学习等相关方面的帮助，为在校学生创造一个更为便捷的生活环境</view>
									<view class="ruleContent">2.作为学生使用的产品，在学校官方有相关管理需求时，我们将积极为相关部门提供协助</view>
								</view>
								<view class="mb-20 ruleContent-tip" style="font-size: 36rpx;letter-spacing: 2rpx;">
									•利益相关声明
								</view>
								<view class="">
									<view class="ruleContent">1.本产品为南京综达网络信息科技有限公司出品，并自行承担盈利和风险，与所在学校无关</view>
									<view class="ruleContent">2.本产品严格遵守相关法律法规，将通过广告以及正规活动盈利，不会通过任何非法手段获利</view>				
								</view>
							</view>
							
						</view>
					</scroll-view>
					<view class="flex items-center justify-center" style="height: 15%;width: 100%;">
						<view class="flex items-center justify-center knowPart" @click="close()" >
							我知道了
						</view>
					</view>
				</view>
				
			</u-popup>
		
		
		<scroll-view :scroll-top="scrTop"
		scroll-y="true" 
		class="scroll-Y"
		:style="{height: caculateHeight()}"
		show-scrollbar="true"
		:lower-threshold="10"
		:refresher-enabled="enableRefresher"
		:refresher-triggered="triggered"
		@refresherrefresh="scrollRefresh"
		@scrolltolower="nextPage"
		@scroll="scrollOfview"
		>
		<view class="mt-40"  v-for="(item, index) in postMessageList" :key="index">
			<info-list :item="item"  :key="index" :index="index"
				 @follow="handleFollow">
			</info-list>
		</view>
		<u-loadmore :status="loadStatus"></u-loadmore>
		</scroll-view>
		
		<!-- </view> -->
		
		
		<!-- 回到顶部 -->
		<!-- <view v-if="scrollTop[tabIndex] > 100" class="go-top" @click="goTop">
			<u-icon color="#01906c" name="arrow-up" size="24"></u-icon>
		</view> -->
		<drag-button text="+" @btnClick="handlePublish()"/>
	</view>
	
</template>

<script>


	import InfoList from "@/pages/home/cpns/info-list.vue"
	
	export default {
		components: {
			InfoList
		},
		
		data() {
			return {
				enableRefresher:true,
				show: false,
				menu:[],
				system:[],
				noticeContent: `
				1.发帖前请先阅读论坛规则，遵守相关规定。
				2.发帖内容应当合法、合理、健康、文明，不得发布违法、反动、暴力、色情等内容。否则将面临账号封禁
				3.发帖时请慎重选择论坛分类，确保帖子与所在版块相关。 
				`,
				old: { scrollTop: 0 },
				triggered: false,
				scrTop: 0,
				scrollTops: [0, 0, 0],
				scrollTop: [0, 0, 0],
				// 加载更多 // loadmore/ loading / nomore
				loadStatus: 'loadmore',
				// 标签栏
				tabIndex: 0,
				tablist: [{
						name: "最新"
					},
					{
						name: "热门"
					},
				],
				// 列表数据
				// swiperIndex: 0,
				postMessageList: [],
				haveImgFlag:false,
				pageNum: 1,
				

			}
		},
		// 监听原生标题栏搜索输入框点击事件
		onNavigationBarSearchInputClicked() {
			this.handleSearch()
		},
		// 监听原生标题栏按钮点击事件
		onNavigationBarButtonTap(e) {
			switch (e.index) {
				case 1:
					this.handlePublish()
					break;
			}
		},
		onShow(){
			this.getUnreadMessageNumber();
		},
		created() {
				let _this = this;
				_this.modile = uni.getSystemInfoSync();
				_this.top = _this.modile.safeArea.top;
				_this.left = _this.modile.safeArea.left;
				_this.diameter = _this.modile.screenHeight / 15;
		},
		onTabItemTap(item) {
			wx.vibrateShort({
				type: 'light', // 可选值：light、medium、heavy（部分安卓机型可能无效）
			});
		},
		onLoad() {
			this.checkIsLogin();
			this.refreshData();
			wx.getSystemInfo({
			  success: res => {
				this.system = res
			  }
			})
			this.statusBarHeight = this.system.statusBarHeight;
			//获取胶囊信息
			this.menu = wx.getMenuButtonBoundingClientRect()
			this.top=this.menu.top
			this.height=this.menu.height
			//打印数据
			// console.log('系统信息', this.system)
			// console.log('胶囊信息', this.menu)
			// console.log(this.system.statusBarHeight)
		},
		onReachBottom() {
			// console.log("触底")
			uni.$u.throttle(this.nextPage, 100)
			// this.nextPage();
		},
		onPullDownRefresh () {
		    this.refreshData()
		    setTimeout(() => {
		        //结束下拉刷新
		      uni.stopPullDownRefresh ();
		    }, 100);
		},
		onPageScroll(event) {
			var that=this;
		    // 获取滚动的距离
		    const scrollTop = event.scrollTop;
			if(scrollTop>50){
				that.enableRefresher=false
			}else{
				that.enableRefresher=true
			}
		    const navbarInstance = this.$refs.navbar;
		    // 根据滚动距离动态改变颜色
		    if (scrollTop > 50) {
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

		methods: {
			openUserKnow() {
				this.show = true
				// console.log('open');
			},
			close() {
				this.show = false
				// console.log('close');
			},
			scrollOfview(event){
				var that=this
				var scrollTop = event.detail.scrollTop
				if(scrollTop>10){
					that.enableRefresher=false
				}else{
					that.enableRefresher=true
				}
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
			haveImg(){
				var that=this;
				// console.log(1)
				if(that.pageNum>=2){
					// console.log(1)
					that.haveImgFlag=true;
					return;
				}else if(that.pageNum==1){
					// console.log(1);
					// console.log(that.postMessageList.length)
					for(var i = 0; i < that.postMessageList.length; i++){
						// console.log(2)
						if(that.postMessageList[i].postImageUrl==null){
							that.haveImgFlag=false;
							console.log("无图片")
							continue;
						}
						if(that.postMessageList[i].postImageUrl.length==0){
							that.haveImgFlag=false;
							console.log("无图片")
							continue;
						}else{
							that.haveImgFlag=true;
							console.log("有图片")
							return;
						}
						console.log("无图片")
					}
					// that.postMessageList.forEach((obj) => {
					//   console.log(obj.id);
					// });
				}
				
			},
			caculateHeight(){
				if(!this.haveImgFlag){
					if(this.postMessageList.length<=4){
						// console.log(0)
						return '99%';
					}else{
						// console.log(1)
						return 'auto';
					}
				}
				else{
					if(this.postMessageList.length<=1){
						// console.log(0)
						return '99%';
					}else{
						// console.log(1)
						return 'auto';
					}
				}
				
			},
			handlePublish() {
				this.$u.route("/pages/home/release")
			},
			// 搜索
			// 搜索
			handleSearch() {
				this.$u.route('/pages/home/search', {
					type: 'info'
				})
			},
			// tab栏切换
			changeTab(item) {
				this.tabIndex = item.index
				this.refreshData();
			},
			reachBottom() {

				this.nextPage();
			},
			checkIsLogin(){
				var that = this;
				// var userParam = {
				// 	userId : '001'
				// }
				// that.$u.post("/user/findUserById")
				that.$u.get("/user/isLogin").then(res=>{
					// console.log(res)
					if(res.data==false){
						that.openUserKnow()
					}
				})
			},
			refreshData() {
				this.pageNum = 1;
				this.loadStatus = 'loading';
				if (this.tabIndex == '0') {
					this.findLatestPostMessageByPage();
				} else if (this.tabIndex == '1') {
					this.findHotPostMessageByPage();
				} else if(this.tabIndex == '2') {
					this.findServicePostMessageByPage();
				}else if(this.tabIndex=='3'){
					this.findActivityPostMessageByPage();
					
				}
				// this.haveImg();
			},
			// 获取列表
			 nextPage() {
				
				if (this.loadStatus == 'nomore') {
					return;
				}
				if (this.tabIndex == '0') {
					this.pageNum = this.pageNum + 1;
					this.findLatestPostMessageByPage();
				}
				if (this.tabIndex == '1') {
					this.pageNum = this.pageNum + 1;
					this.findHotPostMessageByPage();
				}
				if(this.tabIndex == '2'){
					this.pageNum = this.pageNum + 1;
					this.findServicePostMessageByPage();
				}
				if(this.tabIndex == '3'){
					this.pageNum=this.pageNum + 1;
					this.findActivityPostMessageByPage();
					
				}
			},   
				
			findHotPostMessageByPage(){
				var that = this;
				if (that.pageNum == 1) {
					that.postMessageList = [];
				}
				var queryParam = {
					pageSize: 5,
					pageNum: that.pageNum,		
				};
				that.loadStatus = 'loading';
				this.$u.get('/postMessage/findHotPostMessageByPage', queryParam).then(res => {
					
					var newPostings =  res.data.content;
					var totalPage = res.data.totalPage;
					// if (that.pullDownRefreshFlag) {
					// 	that.pullDownRefreshFlag = false;
					// 	uni.stopPullDownRefresh();
					// }
					if (newPostings.length == 0) {
						that.loadStatus = 'nomore';
					}
					if (totalPage == that.pageNum) {
						that.loadStatus = 'nomore';
					}
					var oldPostings = that.postMessageList;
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
					if(that.pageNum==1){
						that.haveImg();
					}
				});
			},
			findLatestPostMessageByPage(){
				var that = this;
				if (that.pageNum == 1) {
					that.postMessageList = [];
				}
				var queryParam = {
					pageSize: 5,
					pageNum: that.pageNum,		
				};
				that.loadStatus = 'loading';
				this.$u.get('/postMessage/findLatestPostMessageByPage', queryParam).then(res => {
					
					var newPostings =  res.data.content;
					// console.log(newPostings)
					var totalPage = res.data.totalPage;
					// if (that.pullDownRefreshFlag) {
					// 	that.pullDownRefreshFlag = false;
					// 	uni.stopPullDownRefresh();
					// }
					if (newPostings.length == 0) {
						that.loadStatus = 'nomore';
					}
					if (totalPage == that.pageNum) {
						that.loadStatus = 'nomore';
					}
					var oldPostings = that.postMessageList;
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
					// console.log(that.oldPostings)
					// console.log(that.postMessageList.length)
					if(that.pageNum==1){
						that.haveImg();
					}
					
				});
				
				
			},
			findActivityPostMessageByPage(){
				var that = this;
				if (that.pageNum == 1) {
					that.postMessageList = [];
				}
				var queryParam = {
					pageSize: 5,
					pageNum: that.pageNum,		
				};
				that.loadStatus = 'loading';
				this.$u.get('/postMessage/findActivityPostMessageByPage', queryParam).then(res => {
					var newPostings =  res.data.content;
					var totalPage = res.data.totalPage;
					if (newPostings.length == 0) {
						that.loadStatus = 'nomore';
					}
					if (totalPage == that.pageNum) {
						that.loadStatus = 'nomore';
					}
					var oldPostings = that.postMessageList;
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
					if(that.pageNum==1){
						that.haveImg();
					}
					
				});
				
				
			},
			findServicePostMessageByPage(){
				var that = this;
				if (that.pageNum == 1) {
					that.postMessageList = [];
				}
				var queryParam = {
					pageSize: 5,
					pageNum: that.pageNum,      
				};
				that.loadStatus = 'loading';
				
				this.$u.get('/postMessage/findServicePostMessageByPage', queryParam).then(res => {              
					var newPostings =  res.data.content;
					var totalPage = res.data.totalPage;
					if (newPostings.length == 0) {
						that.loadStatus = 'nomore';
					}
					if (totalPage == that.pageNum) {
						that.loadStatus = 'nomore';
					}
					var oldPostings = that.postMessageList;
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
					if(that.pageNum==1){
						that.haveImg();
					}
					
				});
				
			},
			// 回到顶部
			scroll(e) {
				const index = this.tabIndex
				this.scrollTop.splice(index, 1, e.detail.scrollTop) // 400显示回到顶部
			},
			// 回到顶部
			goTop() {
				const index = this.tabIndex
				// 解决view层不同步的问题
				this.scrollTops.splice(index, 1, this.scrollTop[index])
				this.$nextTick(function() {
					this.scrollTops.splice(index, 1, 0)
					this.scrollTop.splice(index, 1, 0)
				})
			},
			// // 关注
			// handleFollow(item) {
			// 	this.postMessageList[this.swiperIndex].list[item.index].isFollow = item.value
			// 	const title = item.value ? '关注成功' : '取消成功'
			// 	uni.showToast({
			// 		title,
			// 		icon: 'none',
			// 	})
			// },
			// 改变点赞状态
			handleMark(index) {
				var that = this;
				var thumbFlag = that.postMessageList[index].thumbFlag;
			
				this.$u.post('/thumb/updateThumbState', {
					thumbState:thumbFlag,
					postMessageId:that.postMessageList[index].id,
					
				}).then(res => {
					var newThumbFlag  = res.data;
					that.postMessageList[index].thumbFlag = newThumbFlag;
					if(newThumbFlag==true){
						that.postMessageList[index].thumbNumber=that.postMessageList[index].thumbNumber+1;
					}else{
						that.postMessageList[index].thumbNumber=that.postMessageList[index].thumbNumber-1;
					}
				});
			},
			getUnreadMessageNumber(){
				this.$u.get('/message/getUnreadMessageNumber').then(res => {
					var number = res.data;
					if(number>0){
						uni.setTabBarBadge({
							index: 3,
							text: number.toString(),
						});
					}else{
						uni.removeTabBarBadge({index: 1,});
					}
					
				});
			},
			// onTap() {
			// 	let _this = this;
			// 	let x = '0';
			// 	if (2 * _this.left >= _this.modile.safeArea.width) {
			// 		x = '-100%';
			// 	}
			// 	let create = uni.createAnimation({
			// 		duration: 0
			// 	});
			// 	create.translate(x).step();
			// 	_this.ballAnimation = create.export();
			// 	_this.overBall();
			// },
			// touchmove(e) {
			// 	let _this = this;
			// 	_this.isMove = true;
			// 	if (_this.timeout != null) {
			// 		clearTimeout(_this.timeout);
			// 		_this.timeout = null;
			// 	}
			// 	var touch = e.touches[0] || e.changedTouches[0];
			// 	_this.left = touch.clientX;
			// 	_this.top = touch.clientY;
			// },
			// touchend(e) {
			// 	let _this = this;
			// 	if (!_this.isMove) {
			// 		return;
			// 	}
			// 	_this.finish(e);
			// },
			// touchcancel(e) {
			// 	let _this = this;
			// 	if (!_this.isMove) {
			// 		return;
			// 	}
			// 	_this.finish(e);
			// },
			// finish(e) {
			// 	let _this = this;
			// 	_this.isMove = false;
			// 	var touch = e.touches[0] || e.changedTouches[0];
			// 	_this.left = touch.clientX;
			// 	_this.top = touch.clientY;
			// 	let x = '0';
			// 	if (2 * _this.left + _this.diameter >= _this.modile.safeArea.width) {
			// 		_this.left = _this.modile.safeArea.width;
			// 		x = '-100%';
			// 	} else {
			// 		_this.left = _this.modile.safeArea.left;
			// 	}
			// 	if (_this.top > _this.modile.safeArea.height + _this.modile.safeAreaInsets.bottom) {
			// 		_this.top = _this.modile.safeArea.height + _this.modile.safeAreaInsets.bottom; 
			// 	} else if (_this.top < - _this.diameter / 2) {
			// 		_this.top = - _this.diameter / 2;
			// 	}
			// 	let create = uni.createAnimation({
			// 		duration: 0
			// 	});
			// 	create.translate(x).step();
			// 	_this.ballAnimation = create.export();
			// 	_this.overBall();
			// },
			// overBall() {
			// 	let _this = this;
			// 	_this.timeout = setTimeout(() => {
			// 		_this.timeout = null;
			// 		let create = uni.createAnimation({
			// 			duration: 400,
			// 			timingFunction: 'ease-in'
			// 		});
			// 		create.translate('-50%').step();
			// 		_this.ballAnimation = create.export();
			// 	}, 1200);
			// }
		}
	}
</script>

<style lang="scss" scoped>
	
	.home {
		// display: flex;
		// flex-direction: column;
		// height: calc(100vh - var(--window-top) - var(--window-bottom)); // 视高 - 内容区顶部 - 内容区底部
		// width: 100%;
		background-image:url(https://njtechbbs-1319318112.cos.ap-nanjing.myqcloud.com/9ff23a5738ec45566db4ff187b0f1194.png);
		background-size: 100% 100%;
		display: flex;
		justify-content: center; 
		flex-direction: column;
		padding-left: 0rpx;
		padding-right: 0rpx;
		padding-bottom: 140rpx;
		position: absolute;
		width: 100%;
		// height: 800rpx;
		// height: 100vh;
		// height: 100%;
		// 小程序导航栏
		/* #ifdef MP-WEIXIN */
		::v-deep .u-navbar {
			.iconfont {
				font-size: 48rpx;
				color: $uni-color-green;
			}


			.u-navbar__content {
				margin-right: 180rpx !important; // 胶囊按钮
			}
		}

		/* #endif */

		// 回到顶部
		.go-top {
			position: fixed;
			right: 30rpx;
			bottom: 100rpx;
			height: 80rpx;
			width: 80rpx;
			background: #E5E7EB;
			display: flex;
			justify-content: center;
			align-items: center;
			border-radius: 100%;
		}
		.info-part{
			
		}
	}

	.sticky-style{
		// position: relative;
		// background-color: rgba(0, 0, 0, 0); 
	}
	//1.24
	// .card-1{
	// 	width: 60%;
	// 	height: 100%;
	// 	padding-left: 30rpx;
	// 	padding-right:30rpx;
	// 	position: relative;
	// 	left: -60rpx;
	// }
	.popTop{
		font-weight: 200;
		width: 100%;
		letter-spacing: 2rpx;
		// background-color: #ddffff;
		height: 10%;
		font-size: 34rpx;
	}
	.popCenter{
		// background-color:rgba(0, 0, 0, 0.04);
		// background-color: red;
		height: 100%;
		// border-radius: 10rpx;
	}
	.ruleContent-tip{
		color: #666666;
		font-weight: 400;
	}
	.ruleContent{
		margin-top: 10rpx;
		margin-bottom: 10rpx;
		font-size: 26rpx;
		color: #848587;
	}
	.scroll-user-know{
		
		height: 85%;
		width: 100%;
		
	}
	.userKnowContentPart{
		
		// background-color: red;
		padding-left: 40rpx;
		padding-right: 40rpx;
		// width: auto;
		// height: 100%;
		// width: 100%;
		border-radius: 20rpx;
	}
	// .scroll-lock {
	//   height: 100%;
	//   overflow-y: hidden;
	// }
	.knowPart{
		background-color: #63a7ff;
		box-shadow:#999999 0px 0px 10px; 
		// background:linear-gradient(to right,#ddffff,#F7FBFF,#feeafe);
		color: white;
		height: 50%;
		width: 30%;
		border-radius: 10rpx;
		font-size: 32rpx;
		letter-spacing: 2rpx;
		
	}
	.card-1{
		// width: 90%;
		// height: 100%;
		// padding-left: 20rpx;
		// padding-right:20rpx;
		// position: relative;
		// background-color: #ffffff;
		// left: -20rpx;
		width: 320rpx;
		height: 100%;
		// padding-left: 20rpx;
		
		position: relative;
		left:-20rpx;
		
	}
	.scroll-Y {
		height: 800rpx;
		// background-color: rebeccapurple;
		// height: ;
	}
	
	// 1.24
	// .search-btn{
	// 	height: 50rpx;
	// 	width: 130rpx;
	// 	border-radius: 20rpx;
	// 	position: relative;
	// 	left: -60rpx;
	// 	color: #848587;
	// 	font-size: 20rpx;
	// 	font-weight: 200;
	// 	// margin-left: -100rpx;
	// }
	.search-btn{
		height: 50rpx;
		width: 130rpx;
		border-radius: 20rpx;
		position: relative;
		left: 10rpx;
		color: #848587;
		font-size: 20rpx;
		font-weight: 200;
		box-shadow: 0rpx 4rpx 8rpx 0rpx rgba(0, 0, 0, 0.08);
		// margin-left: -100rpx;
	}
	// .hover_ball_cell {
	// 	position: fixed;
	// 	overflow: hidden;
	// 	border-radius: 50%;
	// 	background: #00ffe8;
	// 	transform: translate(-50%, 0);
	// 	padding: 4rpx;
	//     box-shadow: 0rpx 4rpx 8rpx 0rpx rgba(0, 0, 0, 0.08);
	// 	.wave {
	// 		position: relative;
	// 		width: 100%;
	// 		height: 100%;
	//         display: flex;
	//         justify-content: center;
	//         align-items: center;
	// 		border-radius: 50%;
	// 	}
	// }
	
	
</style>
