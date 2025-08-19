<template>
	<!-- 资讯列表 -->
	<view class="info-list" @click="goDetail()">
	<!-- 头像栏 -->
		<view class="top-part flex flex-row justify-between items-center" style="border-radius: 20rpx;">
			<!-- 头像 -->
			<view class="mt-20  ml-30 flex flex-row justify-center items-center">
				<image class="img-header mr-10" :src="getUserAvatar()" mode="aspectFill" lazy-load @click.stop="goSomeoneDetail()"
					></image>
				<view class="">
					<view class="ml-10 user-nick-name">
						{{postMessage.userNickName}}
					</view>
					
					<!-- <view class="iconfont iconxingbie-nan tag-age"
						:class="[postMessage.sex == 0 ? 'iconxingbie-nan' :'iconxingbie-nv girl']">
						<text class="ml-10">校园生活</text>
					</view> -->
					
					
				</view>
			</view>
			<!-- 关注 -->
			<!-- <view class="flex flex-row justify-center items-center bg-gray-100 rounded-10 px-10 py-5 text-28"> -->
			<view class="text-18 flex justify-end items-center" style="height: 100%;width: 30%;gap: 0rpx">
			<view class="mr-30" style="color: #a09ea1;font-size: 25rpx;">
				{{getTime(postMessage.postTime)}}
			</view>
			<view class="" v-if="postMessage.top" style="height: 100%;width: 50%;">
				<view class="bg-blue flex items-center justify-center topPostMessageStyle"  style="">
					置顶
					<u-icon name="pushpin-fill" color="#ffffff" size="18"></u-icon>
				</view>
			</view>
			
			<!-- 	<template v-if="postMessage.isFollow">
					<text @click="follow(false)">
						已关注
					</text>
				</template>
				<template v-else>
					<view class="flex items-center" @click="follow(true)">
						<text class="iconfont iconjia mr-10 text-24"></text>关注
					</view>
				</template> -->
			</view>
		</view>
		<!-- 标题 -->
		<view class=" postTextContentStyle " >
			<view class=" postTextContentPart">
				{{postMessage.postTextContent}}
			</view>
		</view>
		<!-- 插槽：图片、视频 -->
		<slot>
			<view class="imagePart "  v-if="postMessage.postImageUrl">
				<!-- 图片 -->
				<!-- <u-image class="w-full rounded-20" :src="postMessage.postImageUrl" mode="widthFix" lazy-load></u-image> -->
				<view class="imageSubPart "
					v-for="(imageUrl, imageIndex) in imageUrls" 
					v-if="imageUrl.trim()"
					:key="imageIndex" 
					:style="{ width: calculateImageSubPartWidth(imageUrls.length)}">
						<!-- 使用 u-image 组件展示每个图片链接 -->
						<view class="" style="margin-bottom: 7rpx; display: flex; margin-left: 5rpx; margin-right: auto;" v-if="imageCount==1">
							<u-image
								class="postImage"
								:lazy-load="true"
								width="350rpx"
								height="220rpx"
								:src="imageUrl"
								:key="imageIndex"
								radius="6"
							></u-image>
						</view>
						<view class="" style="margin-bottom: 7rpx;" v-if="imageCount==2">
							<u-image
								class="postImage"
								:lazy-load="true"
								width="310rpx"
								height="230rpx"
								:src="imageUrl"
								:key="imageIndex"
								radius="5"
							></u-image>
						</view>
						<view class="" style="margin-bottom: 7rpx;" v-if="imageCount>=3">
							<u-image
								class="postImage"
								:lazy-load="true"
								width="210rpx"
								height="210rpx"
								:src="imageUrl"
								:key="imageIndex"
								radius="4"
							></u-image>
						</view>
							
				</view>
				<!-- 视频 -->
			<!-- 	<template v-if="postMessage.type === 'video'">
					
					<view class="icon-play iconfont iconbofang"></view>
					<view class="play-info">
						{{postMessage.playNum}}次播放 {{postMessage.playLong}}
					</view>
				</template> -->
			</view>
		</slot>
		
		<!-- 点赞、评论 -->
		<view class="thumbAndComment  flex flex-row justify-center items-center text-gray-500 my-10">
			<!-- <view class="flex flex-row justify-center items-center"> -->
				<!-- <view class="flex flex-row justify-center items-center" @click.stop="handleMark('cry')"> -->
					<!-- <view class="iconfont mr-10 text-36" :class="[handleIcon('cry',1)]"></view> -->
					<!-- {{postMessage.infoNum.cryNum}} -->
				<!-- </view> -->
			<!-- </view> -->
			<view class="flex flex-row justify-start items-center" style="width: 30%;">
				<view class="category-name ml-30">
					<text>#{{postMessage.subCategoryName}}</text>
				</view>
			</view>
			<view class="flex flex-row justify-end items-center mr-20" style="width: 70%;">
				<!-- 联系方式 -->
				<view class="flex flex-row justify-center items-center mr-20"
				 @click.stop="giveMobile(postMessage)" 
				 v-if="postMessage.mobileFlag==true">
					<!-- <u-icon name="thumb-up" size="26" v-if="postMessage.thumbFlag==false"></u-icon>
					<u-icon name="thumb-up-fill" size="26" v-if="postMessage.thumbFlag==true"></u-icon> -->
					<image class="thumbAndCommentSvg " :src="getMobileSvg()"  lazy-load
						></image>
					联系
				</view>
				
				
				<view class="flex flex-row justify-center items-center mr-20" @click.stop="handleMark(postMessage.thumbFlag)">
					<!-- <u-icon name="thumb-up" size="26" v-if="postMessage.thumbFlag==false"></u-icon>
					<u-icon name="thumb-up-fill" size="26" v-if="postMessage.thumbFlag==true"></u-icon> -->
					<!-- <image class="thumbAndCommentSvg mr-10" :src="getThumbActiveSvg()"  lazy-load
						v-if="postMessage.thumbFlag==true"></image> -->
					<image class="thumbAndCommentSvg mr-10" :src="getThumbSvg(postMessage)"  lazy-load
						></image>
					<!-- <view class="iconfont mr-10 text-36" :class="[handleIcon('smile',postMessage.thumbFlag)]"></view> -->
					{{postMessage.thumbNumber}}
				</view>
				<view class="flex flex-row justify-center items-center mr-20" @click.stop="updateFavorites(postMessage.favoritesFlag)">
					<image class="thumbAndCommentSvg mr-10" :src="getFavoritesActiveSvg()"  lazy-load
						v-if="postMessage.favoritesFlag==true"></image>
					<image class="thumbAndCommentSvg mr-10" :src="getFavoritesSvg()"  lazy-load
						v-if="postMessage.favoritesFlag==false"></image>
					<!-- <view class="iconfont mr-10 text-36" :class="[handleIcon('smile',postMessage.thumbFlag)]"></view> -->
					{{postMessage.favoritesNumber}}
				</view>
				<view class="flex flex-row justify-center items-center mr-20" @click.stop="handleComment()">
					<!-- <view class="iconfont iconliaotian mr-10 text-36"></view> -->
					<image class="thumbAndCommentSvg mr-10" :src="getCommentSvg()"  lazy-load
						></image>
					{{postMessage.commentNumber}}
				</view>
				<!-- <view class="flex flex-row justify-center items-center" @click="handleShare()">
					<view class="iconfont iconfenxiang mr-10 text-36"></view> -->
					<!-- {{postMessage.shareNum}} -->
				<!-- </view> -->
			</view>
		</view>
		<!-- 首条评论 -->
		<view class="ml-10 relative firstComment" v-if="item.commentFlag==true">
			<view class="relative  flex flex-row  items-center">
				<!-- <image class="img-header mr-10" :src="getcommentUserAvatar()" mode="widthFix" lazy-load
					></image> -->
				<view class="commentUserName ">{{item.commentUserNickName}}
				
				</view>
				<view class=" flex flex-row  items-center justify-center" style="font-size: 36rpx;font-weight: 200;height: 100%;">
					<text style="font-size: 20rpx;">：</text>
				</view>
				<view class="commentContent">
					{{item.commentContent}}
				</view>
			</view>
		</view>
		<view class="comment-number mb-20 mt-10" v-if="item.commentNumber>0">
			共 {{item.commentNumber}} 条评论
		</view>
		<view class="comment-number mb-20" v-if="item.commentNumber==0">
			暂无评论
		</view>
		
	</view>
</template>

<script>
	/*
	 * InfoList 内容列表
	 * @description 用于首页图文列表信息
	 * @author MrThinco
	 * @property {Object} item 列表信息
	 * @property {Number} index 列表信息索引
	 * @property {Boolean} isDetail 是否详情页
	 */
	export default {
		props: {
			item: Object,
			index: {
				type: [Number, String],
				default: -1
			},
			isDetail: {
				type: Boolean,
				default: false
			}
		},
		data() {
			return {
				imageCount:0,
				postMessage: null,
				imageUrls:[],
				svgCode: `<svg id="图层_1" data-name="图层 1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 20 15"><defs><style>.cls-1{fill-rule:evenodd;fill:url(#未命名的渐变_11);}</style><linearGradient id="未命名的渐变_11" x1="2.91" y1="7.69" x2="17.35" y2="7.69" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#a9f9ff"/><stop offset="0.84" stop-color="#ffd7f9"/></linearGradient></defs><path id="路径_86" data-name="路径 86" class="cls-1" d="M16.68,2.7a4.5,4.5,0,0,0-6-.33l-.21.16-.21-.16a4.52,4.52,0,0,0-6,.33,4.34,4.34,0,0,0-.19,6C5.1,9.89,6.35,11.19,7.49,12.2A14.87,14.87,0,0,0,9.1,13.46a2,2,0,0,0,2.71,0,13.15,13.15,0,0,0,1.61-1.26,47.21,47.21,0,0,0,3.46-3.47A4.34,4.34,0,0,0,16.68,2.7Z"/></svg>`
			}
		},
		created() {
		    // 在这里初始化数据
		    console.log(this.item);
			this.postMessage = this.item;
		    if (this.item) {
		         this.imageUrls = this.getImage(this.item).split(',');
		    }
			// console.log("imageUrls")
			// console.log(this.imageUrls);
		},
		watch: {
		    item: {
		        handler(val) {
		            this.postMessage = val;
		            // console.log("val", val);
		            // 在这里处理数据的变化
		            if (this.getImage(val)) {
						this.imageUrls = this.getImage(val).split(',');
						// console.log("imageUrls", this.imageUrls);
					}
		            
		        },
		        immediate: true,
		    }
		},
		methods: {
			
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
			//获取头像
			getUserAvatar() {
				return this.postMessage.userAvatarUrl ? this.postMessage.userAvatarUrl : '/static/img/icon/pig.svg';
			},
			getcommentUserAvatar(){
				return this.postMessage.userAvatarUrl ? this.postMessage.userAvatarUrl : '/static/img/icon/pig.svg';
			},
			//获取点赞、回复图标 1.31
			getCommentSvg(){
				return '/static/img/icon/comment.svg';
			},
			getSubscribeActiveSvg(){
				return '/static/img/icon/subscribe-active.svg';
			},
			getSubscribeSvg(){
				return '/static/img/icon/subscribe.svg';
			},
			getMobileSvg(){
				return '/static/img/icon/mobile.svg';
			},
			// getThumbActiveSvg(){
			// 	return '/static/img/icon/thumb-active.svg';
			// },
			getThumbSvg(postMessage){
				if(postMessage.thumbFlag==false){
					return '/static/img/icon/thumb.svg';
				}
				else{
					return '/static/img/icon/thumb-active.svg';
				}
				
			},
			
			getFavoritesActiveSvg(){
				return '/static/img/icon/favorites-active.svg';
			},
			getFavoritesSvg(){
				return '/static/img/icon/favorites.svg';
			},
			// 关注
			follow(value) {
				this.$emit('follow', {
					value,
					index: this.index
				})
			},
			updateFavorites(favoritesFlag){
				var that = this;
				var favoritesFlag = favoritesFlag;
							
				this.$u.post('/postMessage/updateFavoritesState', {
					favoritesState:favoritesFlag,
					postMessageId:that.postMessage.id,
					
				}).then(res => {
					var newfavoritesFlag  = res.data;
					that.postMessage.favoritesFlag = newfavoritesFlag;
					if(newfavoritesFlag==true){
						that.postMessage.favoritesNumber=that.postMessage.favoritesNumber+1;
					}else{
						that.postMessage.favoritesNumber=that.postMessage.favoritesNumber-1;
					}
				});
			},
			// 表情处理
			handleIcon(type, index) {
				// console.log(index);
				if (type === 'smile') {
					if (index == true) {
						return 'active,icondianzan'//点赞
					} else {
						return 'iconthumbsup'
					}
				} else {
					if (index === 2) {
						return 'active,iconz-nolikeFill'//踩
					} else {
						return 'iconz-nolike'
					}
				}
			},
			// 操作表情
			handleMark(thumbFlag) {
				var that = this;
				var thumbFlag = thumbFlag;
							
				this.$u.post('/thumb/updateThumbState', {
					thumbState:thumbFlag,
					postMessageId:that.postMessage.id,
					
				}).then(res => {
					var newThumbFlag  = res.data;
					that.postMessage.thumbFlag = newThumbFlag;
					if(newThumbFlag==true){
						that.postMessage.thumbNumber=that.postMessage.thumbNumber+1;
					}else{
						that.postMessage.thumbNumber=that.postMessage.thumbNumber-1;
					}
				});
			},
			// 评论
			handleComment() {
				if (!this.isDetail) return this.goDetail()
				this.$emit('comment')
			},
			// 分享
			handleShare() {
				if (!this.isDetail) return this.goDetail()
				this.$emit('share')
			},
			// 进入详情页
			goDetail() {
				var that = this;
			    if (this.isDetail) return // 详情页，不跳转
				var queryParam = {
					postMessageId:that.postMessage.id,
				};
			    this.$u.get('/postMessage/postMessageDetectEffective',queryParam).then(res => {
			    	var postMessageEffective = res.data;
			    	if(postMessageEffective==true){
						 this.$u.route('pages/home/detail?postMessageId='+this.postMessage.id);
					}
					else{
						uni.showToast({
							title:'该帖子已不存在',
							icon:'none'
						})
					}
			    	
			    });	    
			},
			//1.19
			getImage(item){
				// console.log(item)
				// console.log(item.postImageUrl)
				return item.postImageUrl;
			},
			calculateImageSubPartWidth(length) {
				var that=this;
			        if (length === 1) {
						that.imageCount=length;
			            return '100%';
			        } else if (length === 2) {
						that.imageCount=length;
			            return '50%';
			        } else {
						that.imageCount=length;
			            return '33.33%';
			        }
			},
			goSomeoneDetail(){
				this.$u.route('/pages/mine/other?userId='+this.postMessage.userId)
			},
			giveMobile(postMessage){
				var that = this;
				//把联系方式复制到用户剪贴板上
				if(postMessage.mobileFlag){
					var queryParam = {
						postMessageId:postMessage.id,
					};
					this.$u.get('/postMessage/findMobileByPostMessageId',queryParam).then(res => {
						var mobile = res.data;
						
						uni.setClipboardData({
							data: mobile,
							success:function(){
								uni.showToast({
									title:'用户电话已经复制到剪切板',
									icon:'none'
								})
							}
						});
					});
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	
	.info-list {
	  // position: relative;
	  // width: 90%;
	  display: flex; /* 使用 Flex 布局 */
	  flex-wrap: wrap; /* 允许内容折行到下一行 */
	  
	  animation-duration: 0.5s; /* 设置动画时长为0.5秒，根据实际需要调整 */
	  animation-name: fadeInLeft; /* 设置动画名称为fadeInLeft，需要在动画中定义该名称的动画效果 */
	  animation-timing-function: ease-in-out; /* 设置动画缓动函数，可以根据需要调整 */
	  // padding: 20rpx;
	  background-color: #fefeff;
	  // box-shadow: 0 0 6upx rgba(0, 0, 0, 0.1);
	  box-shadow:#e8e8e8 6rpx 6rpx 10px;
	  margin-left: 30rpx;
	  margin-right: 30rpx;
	  border-radius: 30rpx;
	}
	
	/* 定义 fadeInLeft 动画效果，根据需要调整 keyframes 中的属性 */
	@keyframes fadeInLeft {
	  from {
	    opacity: 0;
	    transform: translateX(-20px);
	  }
	  to {
	    opacity: 1;
	    transform: translateX(0);
	  }
	}

	.img-header {
		// width: 80rpx;
		// height: 80rpx;
		// border-radius: 100%;
		// // margin-left: 10rpx;
		// // margin-top: 10rpx;
     	width: 70rpx;
  		height: 70rpx;
 		border-radius: 50%;
 		border: 12rpx solid #ffffff;
 		margin-top: -38rpx; // 微微向上突出
 	 	z-index: 10;
 	 	position: relative;		
	}

	.thumbAndCommentSvg{
		width: 45rpx;
		height: 45rpx;
		border-radius: 100%;
		// margin-left: 10rpx;
		// margin-top: 10rpx;
	}

	.tag-age {
		background-color: $uni-color-blue;
		color: #FFFFFF;
		font-size: 24rpx;
		padding: 2rpx 10rpx;
		margin-left: 10rpx;
		border-radius: 20rpx;

		&.girl {
			background-color: $uni-color-pink;
		}
	}

	.icon-play {
		position: absolute;
		font-size: 120rpx;
		color: #FFF;
	}
	
	.topPostMessageStyle{
		color: white;
		border-radius: 0rpx 20rpx 0rpx 0rpx;
		height: 50%;
		width: 100%;
	}

	.play-info {
		position: absolute;
		right: 10rpx;
		bottom: 10rpx;
		color: #FFF;
		background-color: rgba(153, 153, 153, 0.75);
		border-radius: 50rpx;
		padding: 5rpx 20rpx;
		font-size: 25rpx;
	}

	.active {
		color: #19be6b;

		view {
			color: #19be6b;
		}
	}
	.commentUserName {
	  height: 100%;
	  font-size: 22rpx;
	  font-weight: 200;
	  // background-color: #19be6b;
	  width: auto; /* 让宽度自适应内容 */
	  // min-width: 0; /* 设置最小宽度为0，以便在内容超出时收缩宽度 */
	  max-width: 20%; /* 设置最大宽度为20% */
	  overflow: hidden; /* 隐藏超出容器的内容 */
	  white-space: nowrap; /* 不换行 */
	  text-overflow: ellipsis; /* 显示省略号 */
	  margin-left: 20rpx;
	}

	.commentContent{
		height: 100%;
		width: auto; /* 让宽度自适应内容 */
		// min-width: 0; /* 设置最小宽度为0，以便在内容超出时收缩宽度 */
		max-width: 70%; /* 设置最大宽度为20% */
		white-space:nowrap;
		// background-color: #fc02ff;
		color: #646464;
		letter-spacing: 2rpx;
		margin-left: 0rpx;
		font-weight: 200;
		font-size: 22rpx;
		overflow: hidden; /* 隐藏超出容器的内容 */
		white-space: nowrap; /* 不换行 */
		text-overflow: ellipsis; /* 显示省略号 */
	}
	.comment-number{
		margin-left: 32rpx;
		font-weight: 200;
		color: #d3d3d2;
		letter-spacing: 2rpx;
	}
	.imagePart {
		display: flex;
		// height: 700rpx;
		width: 100%;
		// background-color: saddlebrown;
		padding: 20rpx;
		flex-wrap: wrap;
		align-items: center; /* 垂直居中 */
		margin-top: -15rpx;
		margin-bottom: -15rpx;
		scale: 0.95; /* 缩小整体大小 */
	}
	
	.imageSubPart {
		// flex: 0 0 33.33%;
		// box-sizing: border-box;
		// background-color: blue;
		
		justify-content: center;
		align-items: center;
		display: flex;
		margin-top: -15rpx;
	}
	.firstComment{
		width: 95%;
		// background-color: #19be6b;
	}
	
	.postMessage-time{
		// background-color: #19be6b;
		position: relative; /* 使用 absolute 定位 */
		top: -10rpx; /* 顶部距离为 0，即父元素的上边缘 */
		// right: 30rpx; /* 左侧距离为 0，即父元素的左边缘 */
		color: #a4a4a4;
	}
	
	.top-part{
		// background-color: #19be6b;
		width: 100%;
		// padding-top: 30rpx;
	}
	.thumbAndComment{
		position: relative;
		right: 0rpx;
		bottom: 0rpx;
		width: 100%;
	}
	.user-nick-name{
		color: #000000d5;
		font-size: 16px;
		font-weight: 50	0;
		margin-top: -25rpx;
	}
	
	.category-name{
		color: #a09ea1;
		font-size: 25rpx;
	}
	.postTextContentStyle{
			display: flex;
			// word-wrap: break-word; /* 换行时自动在单词内断开 */
			// display: -webkit-box;
			// -webkit-box-orient: vertical;
			// background-color: blue;
			// justify-content: center;
			margin-bottom: 20rpx;
			// padding-left: 30rpx;
			// padding-right: 28rpx;
			font-size: 14px;
			font-weight: 400;
			margin-top: 5rpx;
			color: #2b2b2b;
			.postTextContentPart{
				line-height: 1.6;
				white-space: pre-line;  /* 允许文本换行 */
				word-wrap: break-word; /* 换行时自动在单词内断开 */
				// background-color: red;
				padding-left: 20rpx;
				margin-left: 30rpx;
				margin-right: 30rpx;
				padding-right: 20rpx;
				text-align: justify; 
				overflow: hidden;
				-webkit-line-clamp: 6;
				text-overflow: ellipsis;
				display: -webkit-box;
				-webkit-box-orient: vertical;
			}
		}
</style>
