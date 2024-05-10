<template>
	<view class="page">
		<!-- #ifdef MP-WEIXIN -->
		<u-navbar placeholder
		 ref="navbar"
		:safeAreaInsetTop="true"
		>
			<view slot="left" class="" @click="goBack()">
				<u-icon name="arrow-left" size="20"></u-icon>
			</view>
			<view slot="center" class="nav-center">
				我的收藏
			</view>
		</u-navbar>
		<!-- #endif -->
		<view class="detail" :style="{
				height: caculateHeight(),
			}">
			<view class="detail-info">
				
				<view class="mt-40" v-for="(item, index) in postMessageList" :key="index">
					<info-list :item="item"  :key="index" :index="index"  @follow="handleFollow">
					</info-list>
					<!-- <u-loadmore :status="loadStatus"></u-loadmore> -->
				</view>
				<view class="loadmore-part">
					<u-loadmore :status="loadStatus"></u-loadmore>
				</view>
				<!-- 回到顶部 -->
				<!-- <view v-if="scrollTop[tabIndex] > 100" class="go-top" @click="goTop">
					<u-icon color="#01906c" name="arrow-up" size="24"></u-icon>
				</view> -->
				<!-- <drag-button text="+" @btnClick="handlePublish()"/> -->
					
			</view>
				
		</view>

		</view>
		
	</view>
</template>

<script>

	import InfoList from "@/pages/home/cpns/info-list.vue"
	export default {
		components: {
			InfoList,
		},
		data() {
			return {
				showComment: false, // 评论
				subCommentList:[],
				haveImgFlag:false,
				commentId:'',
				comment:{},
				// showShare: false, // 分享
				info: {},
				
				noDataFlag: false,
				loadStatus: 'loadmore',
				
				tabIndex: 0,
				pageNum: 1,
				postMessageList:[],
				
			}
		},
		onLoad(option) {
			this.refreshData();
			this.commentId = option.commentId
			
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
		    } else {
		      // 滚动未超过100时保持透明
		      if (navbarInstance && navbarInstance.changeColors) {
		          navbarInstance.recoverColors();
		        }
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

		created() {
				let _this = this;
				_this.modile = uni.getSystemInfoSync();
				_this.top = _this.modile.safeArea.top;
				_this.left = _this.modile.safeArea.left;
				_this.diameter = _this.modile.screenHeight / 15;
			},
		
		
		methods: {
			goBack(){
				uni.navigateBack({
				    delta: 1 // 返回上一个页面，可以根据需要调整 delta 的值
				  });
			},
			

			refreshData() {
					this.pageNum = 1;
					this.loadStatus = 'loading';
					// if (this.tabIndex == '0') {
					// 	this.findLatestPostMessageByPage();
					// } else if (this.tabIndex == '1') {
					// 	this.findHotPostMessageByPage();
					// } 
					this.findAllUserFavorites();
			},
			findcommentById(){
				var that = this;			
				var queryParam = {	
					commentId: that.commentId,
				};				
				this.$u.get('/postMessage/findCommentById', queryParam).then(res => {
					that.comment = res.data;
				    
				});
			},
			showCommentClick(){
				this.showComment=true
			},
			
			
			
			getUserAvatar() {
				return this.comment.userAvatarUrl ? this.comment.userAvatarUrl :
					'/static/img/header/pig.svg';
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
			
			// 关注
			handleFollow(item) {
				this.info.isFollow = item.value
				const title = item.value ? '关注成功' : '取消成功'
				uni.showToast({
					title,
					icon: 'none',
				})
			},
			// 预览
			handlePreview(current) {
				uni.previewImage({
					urls: this.imageUrls,
					current
				})
			},
			
			calculateImageSubPartWidth(imageCount) {
				var that=this;
			        if (imageCount === 1) {
						
			            return '100%';
			        } else if (imageCount === 2) {
						
			            return '50%';
			        } else {
						
			            return '33.33%';
			        }
			},
			
			findAllUserFavorites(){
				var that = this;
				var userFavoritesParam={
					pageSize:5,
					pageNum:that.pageNum
				};
				if (that.pageNum == 1) {
					that.postMessageList = [];
				}
				that.loadStatus = 'loading';
				this.$u.get('/postMessage/findAllUserFavorites',userFavoritesParam).then(res=>{
						var totalPage = res.data.totalPage;
						var newPostings = res.data.content;
					// console.log(res.data)
					if (newPostings.length == 0) {
						that.loadStatus = 'nomore';
					}
					if (totalPage == that.pageNum) {
						that.loadStatus = 'nomore';
					}
					// that.postMessageList = res.data.content;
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
					console.log(res.data.content);
					if(that.pageNum==1){
						that.haveImg();
					}
				})
			},
			
			nextPage(){
				
				if(this.loadStatus == 'nomore'){
					return;
				}
				// else if(this.loadStatus == 'loadmore'){
					this.pageNum = this.pageNum + 1 ;
					console.log("调用nextPage");
					console.log(this.pageNum);
					this.findAllUserFavorites();
				// }
				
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
						if(that.postMessageList[i].postImageUrl.length==0){
							that.haveImgFlag=false;
							// console.log("无图片")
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
						return '90%';
					}else{
						// console.log(1)
						return 'auto';
					}
				}
				else{
					if(this.postMessageList.length<=1){
						// console.log(0)
						return '90%';
					}else{
						console.log(1)
						return 'auto';
					}
				}
				
			},
			
			
		}
	}
</script>

<style lang="scss" scoped>
	.page{
		position: absolute;
		height: 100%;
		width: 100%;
		// background:linear-gradient(to top right,#cfffff,#F7FBFF,#fef6fe);
		background:linear-gradient(to right,#ddffff,#F7FBFF,#feeafe);
	
	}
	.detail-page {
		// background-color: blue;
		// display: flex;
		// flex-direction: column;
		// height: calc(100vh - var(--window-top) - var(--window-bottom)); // 视高 - 内容区顶部 - 内容区底部
		// width: 100%;
		// background-image:url(https://njtechbbs-1323464555.cos.ap-nanjing.myqcloud.com/test%2Fhome-background.jpg);
		background-size: 100% 100%;
		
		display: flex;
		justify-content: center; 
		flex-direction: column;
		padding-left: 0rpx;
		padding-right: 0rpx;
		// padding-bottom: 140rpx;
		position: absolute;
		width: 100%;
		
		// 小程序导航栏
		/* #ifdef MP-WEIXIN */
		/deep/ .u-navbar {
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
		
	}
	.loadmore-part{
		height: 160rpx;
		display: flex;
		align-items: center;
		// background-color: #ddffff;
	}
	.detail-info{
		position: relative;
		width: 100%;
		// height: 100%;
		// background-color: #909190;
		// background-color: ghostwhite;
		border-radius: 20rpx;
		// padding-left: 10rpx;
		// padding-right: 10rpx;
		padding-top: 20rpx;
		
	}
	.toSubCommentUserNikeNameStyle{
		display: flex;
		width: 90%;
		align-items: center;
		font-size: 24rpx;
		color: #919694;
	}
	.userNickNameStyle-1 {
	    width: auto; /* 让宽度自适应内容 */
	    // min-width: 0; /* 设置最小宽度为0，以便在内容超出时收缩宽度 */
	    max-width: 80%; /* 设置最大宽度为20% */
	    // background-color: #a09ea1;
	    height: 40%;
	    letter-spacing: 1rpx;
	    font-weight: 500;
	    overflow: hidden; /* 隐藏超出容器的内容 */
	    white-space: nowrap; /* 不换行 */
	    text-overflow: ellipsis; /* 显示省略号 */
		font-size: 28rpx;
	}
	.userNickNameStyle-2 {
	    width: auto; /* 让宽度自适应内容 */
	    // min-width: 20%; /* 设置最小宽度为0，以便在内容超出时收缩宽度 */
	    max-width: 40%; /* 设置最大宽度为20% */
	    // background-color: #a09ea1;
	    height: 40%;
	    letter-spacing: 1rpx;
	    font-weight: 500;
	    overflow: hidden; /* 隐藏超出容器的内容 */
	    white-space: nowrap; /* 不换行 */
	    text-overflow: ellipsis; /* 显示省略号 */
		font-size: 28rpx;
	}
	.comment{
		border-top: 1rpx solid #eeeeee;
		padding-top: 20rpx;
		
	}
	.comment-text{
		font-size: 34rpx;
		font-weight: 340;
		color: #000000;
	}
	.top-part{
		// background-color: #19be6b;
		// width: 100%;
		position: relative;
		padding-left: 20rpx;
		padding-right: 20rpx;
		
	}
	.detail{
		margin-top: 36rpx;
		background-color: white;
		// background-color: rebeccapurple;
		position: relative;
		// height: 85%;
		border-radius: 20rpx;
		padding-bottom: 140rpx;
		// flex: 1;
	}
	.imagePart {
	    display: flex;
		// height: 700rpx;
	    // background-color: saddlebrown;
	    flex-wrap: wrap;
	    align-items: center; /* 垂直居中 */
	}
	
	.imageSubPart {
	    // flex: 0 0 33.33%;
	    // box-sizing: border-box;
	    // background-color: blue;
	    justify-content: center;
		align-items: center;
		display: flex;
	}
	.img-header {
		width: 80rpx;
		height: 80rpx;
		border-radius: 100%;
	}
	.user-nick-name{
		color: #151615;
		font-size: 30rpx;
		font-weight: 500;
		letter-spacing: 2rpx;
	}
	.comment-time{
		// background-color: #19be6b;
		position: relative; /* 使用 absolute 定位 */
		top: 0rpx; /* 顶部距离为 0，即父元素的上边缘 */
		right: 30rpx; /* 左侧距离为 0，即父元素的左边缘 */
		color: #a4a4a4;
	}
	.bottom-part{
		height: auto;
		padding-left: 30rpx;
		padding-right: 30rpx;
		border-top-left-radius: 20rpx;
		border-top-right-radius: 20rpx;
		box-shadow: 0 0 1upx rgba(0, 0, 0, 0.2);
		// box-shadow: 1rpx 0rpx 0rpx 0rpx rgba(0, 0, 0, 0.08);
		// background-color: blueviolet;
	}
	.have-talk{
		position: relative;
		margin-left: 20rpx;
		width: 60%;
		height: 100%;
		background-color: #f8f8f9;
		display: flex;
		align-items: center;
		border-radius: 40rpx;
		color: #d7d6d8;
		padding-left: 20rpx;
	}
	.thumbAndComment{
		position: relative;
		right: 0rpx;
		bottom: 0rpx;
		width: 100%;
		// background-color: beige;
		height: 50rpx;
	}
	.nav-center{
		font-size: 38rpx;
		font-weight: 500;
		// width: 90%;
		height: 100%;
		// background-color: blue;
		display: flex;
		align-items: center;
		position: relative;
	}
	.commentTextContentStyle{
		white-space: normal;  /* 允许文本换行 */
		word-wrap: break-word; /* 换行时自动在单词内断开 */
		display: -webkit-box;
		-webkit-box-orient: vertical;
		
		margin-bottom: 20rpx;
		padding-left: 30rpx;
		padding-right: 30rpx;
		
	}
	.category-name{
		color: #a09ea1;
		font-size: 25rpx;
	}
	.thumbAndCommentSvg{
		width: 45rpx;
		height: 45rpx;
		border-radius: 100%;
		// margin-left: 10rpx;
		// margin-top: 10rpx;
	}
</style>
