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
				个人空间
			</view>
		</u-navbar>
		<!-- #endif -->
		<!-- <u-action-sheet @close="closePopUp()" @select="selectClick" 
			:closeOnClickOverlay="true" :closeOnClickAction="true" 
			:actions="moreList" :title="title" :show="MoreShow">
		</u-action-sheet> -->
				
		<view class="my">
				<image :src="avatarUrl" class="avatar-image" mode="aspectFill"></image>
				<view class="title">{{userName}}</view>
				<view class="signature">签名：{{signature}}</view>
				
				<view class="subscribe-and-fans">
					<view class="subscribe">
						{{subscribeNumber}}关注
					</view>
					<view class="fans">
						{{fansNumber}}粉丝
					</view>
					
					
				</view>
				<view class="subscribe-no" @click="updateSubscribeState()" v-if="subscribeFlag == false">
					<u-button class="button">+关注</u-button>
				</view>
				<view class="subscribe-yes" @click="updateSubscribeState()" v-else-if="subscribeFlag == true">
					<u-button class="button">已关注</u-button>
				</view>
				<!-- <view class="school">{{userSchool}}</view> -->
		</view>
		
		
		
		<view class="post-content" :style="{
				height: caculateHeight(),
			}">
			<view class="" style="width: 50%;">
				<!-- <view class="bg-gray"> -->
					<u-tabs  class=""
					ref="tabs" @change="change" :list="list" :current="current"
						lineColor="#ffffff" 
						:activeStyle="{color:'#000000',fontSize: '34rpx',fontWeight:'500', lineHeight: 'normal'}" 
						:inactiveStyle="{color:'#909399',fontWeight:'500',fontSize: '32rpx', lineHeight: 'normal'}" lineWidth="30"
						:scrollable="false">
					</u-tabs>
				<!-- </view> -->
				
			</view>
			
			<!-- <view style="display: flex;justify-content: center;">
				<u-tabs
				:list="list" 
				:is-scroll="false" 
				:current="current" 
				@change="change" 
				
				></u-tabs>
			</view> -->
			
			<view class="white-board-part" v-if="current == 0 ">
				<view class="white-board" v-for="(post,index) in postMessageList" :key="index">
					<view class="container" @click="goDetailPostMessage(post.id)">
						
						<view class="" style="display: flex;flex-direction: row;align-items: flex-end;margin-top: 15rpx;">
							<view class="time-day">{{formatDay(post.postTime)}}</view>
							<view style="color: #B2B2B2">{{formatMonth(post.postTime)}}</view>
							<view style="color: #B2B2B2" class="ml-20">{{formatTime(post.postTime)}}</view>
						
						</view>
						
						<view class="post-text"  >{{post.postTextContent}}</view>
						
						<view class="imagePart" v-if="post.postImageUrl">				
							<view class="imageSubPart"
								v-for="(imageUrl, imageIndex) in getImage(post).split(',')" 
								v-if="imageUrl.trim()"
								:key="imageIndex" 
								:style="{ width: calculateImageSubPartWidth(getImage(post).split(',').length)}">
								
									<view class="" style="margin-bottom: 7rpx;" v-if="getImage(post).split(',').length==1">
										<u-image
											class="postImage"
											:lazy-load="true"
											width="600rpx"
											height="600rpx"
											:src="imageUrl"
											:key="imageIndex"
											radius="6"
										></u-image>
									</view>
									<view class="" style="margin-bottom: 7rpx;" v-if="getImage(post).split(',').length==2">
										<u-image
											class="postImage"
											:lazy-load="true"
											width="320rpx"
											height="320rpx"
											:src="imageUrl"
											:key="imageIndex"
											radius="5"
										></u-image>
									</view>
									<view class="" style="margin-bottom: 7rpx;" v-if="getImage(post).split(',').length>=3">
										<u-image
											class="postImage"
											:lazy-load="true"
											width="210rpx"
											height="210rpx"
											:src="imageUrl"
											:key="imageIndex"
											radius="2"
										></u-image>
									</view>
							</view>
						</view>
						
						
						
						<!-- <view class="dividing-line">{{index === postMessageList.length-1 ?"———————————没有更多啦———————————":"———————————————————————————"}}</view> -->
						
					</view>
					
				</view>
				<view class="loadmore-part">
					<u-loadmore :status="loadStatus"></u-loadmore>
				</view>
			</view>
			
			<view class="white-board-part" v-else-if="current == 1">
				<view class="white-board" v-for="(comment,index) in commentList" :key="index" >
					<view class="container" @click="goDetailComment(comment.id)">
						
						<view  style="display: flex;flex-direction: row;align-items: flex-end;margin-top: 15rpx;" >
							<!-- <view class="time"> -->
								<view class="time-day">{{formatDay(comment.commentTime)}}</view>
								<view style="color: #B2B2B2">{{formatMonth(comment.commentTime)}}</view>
								<view style="color: #B2B2B2" class="ml-20">{{formatTime(comment.commentTime)}}</view>
				
						</view>
						
						<view class="post-text" >{{comment.commentTextContent}}</view>
					</view>
					
				</view>
				<view class="loadmore-part">
					<u-loadmore :status="loadStatus"></u-loadmore>
				</view>
			</view>
			
		</view>
		
	</view>
	
</template>

<script>
	export default {
		data() {
			return {
				title:'操作',
			
				MoreShow: false,
				moreList: [{
							name: '删除',
							fontSize:'20'
						},
						
					],
			
				
				list:[
					{
						name:'帖子'
					},
					{
						name:'评论'
					}
				],
				
				current:0,
				moreFlag:true,
				postMessageList:[],
				commentList:[],
				imageUrls:[],
				haveImgFlag:false,
				postMessageIndex:'',//帖子数组的下标
				commentIndex:'',//评论数组的下标
				
				// outputDate:'',
				deletePostMessageId:'',
				deleteCommentId:'',
				userName:'',
				avatarUrl:'',
				userSchool:'',
				signature:'',
				subscribeNumber:'',
				fansNumber:'',
				noDataFlag: false,
				loadStatus: 'loadmore',
				pageNum:1,
				tabIndex:0,
				userId:'',
				subscribeFlag:false,
			}
		},
		onReachBottom() {
			
			this.nextPage();
		},
		// onShow() {
		// 	this.refreshData();
		// },
		
		onLoad(option) {
			
			// this.findAllMyCommentByPage();
			this.userId = option.userId;
			console.log(this.userId);
			this.findAllPostMessage();
			this.findOtherUserById();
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
		methods: {
			change(index) {
				this.current = index.index;
				this.refreshData();
			},
			
			findAllPostMessage(){
				var that = this;
				var queryParam={
					userId:this.userId,
					pageSize:5,
					pageNum:that.pageNum
				};
				if (that.pageNum == 1) {
					that.postMessageList = [];
				}
				that.loadStatus = 'loading';
				that.$u.get('/postMessage/findAllOtherPostMessage',queryParam).then(res=>{
						var totalPage = res.data.totalPage;
						var newPostings = res.data.content;
					// console.log(res.data)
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
					console.log(res.data.content);
					if(that.pageNum==1){
						that.haveImg();
					}
				})
				
			},
			
			
			findAllMyCommentByPage(){
				var that = this;
				var queryParam={
					userId:that.userId,
					pageSize:10,
					pageNum:that.pageNum
				};
				if (that.pageNum == 1) {
					that.commentList = [];
				}
				that.loadStatus = 'loading';
				that.$u.get('/postMessage/findAllMyCommentByPage',queryParam).then(res=>{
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
					var oldPostings = that.commentList;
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
			
			formatDay(inputDate) {
			      const dateObj = new Date(inputDate);
			      const year = dateObj.getFullYear();
			      const month = ('0' + (dateObj.getMonth() + 1)).slice(-2);
			      const day = ('0' + dateObj.getDate()).slice(-2);
			      const hours = ('0' + dateObj.getHours()).slice(-2);
			      const minutes = ('0' + dateObj.getMinutes()).slice(-2);
			
			      inputDate = `${day}`;
				  return inputDate;
			},
			
			formatTime(inputDate){
				const dateObj = new Date(inputDate);
				const year = dateObj.getFullYear();
				const month = ('0' + (dateObj.getMonth() + 1)).slice(-2);
				const day = ('0' + dateObj.getDate()).slice(-2);
				const hours = ('0' + dateObj.getHours()).slice(-2);
				const minutes = ('0' + dateObj.getMinutes()).slice(-2);
							
				inputDate = `${hours}:${minutes}`;
				return inputDate;
			},
			
			formatMonth(inputDate) {
			      const dateObj = new Date(inputDate);
			      const year = dateObj.getFullYear();
				  
			      // const month = ('0' + (dateObj.getMonth() + 1)).slice(-2);
				  const month =dateObj.getMonth() + 1;
				  
			      const day = ('0' + dateObj.getDate()).slice(-2);
			      const hours = ('0' + dateObj.getHours()).slice(-2);
			      const minutes = ('0' + dateObj.getMinutes()).slice(-2);
			
			      inputDate = `/${month}`;
				  return inputDate;
			},
			
			getImage(item){
				// console.log(item)
				// console.log(item.postImageUrl)
				return item.postImageUrl;
			},
			calculateImageSubPartWidth(length) {
				var that=this;
					if (length === 1) {
						
						return '100%';
					} else if (length === 2) {
						
						return '50%';
					} else {
						
						return '33.33%';
					}
			},
			goBack(){
				// uni.reLaunch({
				//     url: "../home/home"
				//   });
				uni.navigateBack({
				    delta: 1 // 返回上一个页面，可以根据需要调整 delta 的值
				  });
			},
			
			findOtherUserById(){
				var that = this;
				var queryParam = {
					userSubscribeId:that.userId
				};
				that.$u.get("/user/findOtherUserById",queryParam).then(res=>{
						// console.log(res.data);
						that.role = res.data.role;
						that.userName = res.data.nickName;
						that.userSchool = res.data.userSchool;
						that.avatarUrl = res.data.avatarUrl;
						
						if(res.data.signature==null){
							that.signature = "暂无个人签名";
						}else{
							that.signature = res.data.signature;
						}
						
						that.subscribeNumber = res.data.subscribeNumber;
						that.fansNumber = res.data.fansNumber;
						that.subscribeFlag = res.data.subscribeFlag;
					})
			},
			
			updateSubscribeState(){
				var that = this;
				var queryParam = {
					userSubscriberId:that.userId,
					subscribeState:that.subscribeFlag
				};
				that.$u.post("/user/updateSubscribeState",queryParam).then(res=>{
					that.subscribeFlag = res.data.subscribeFlag
					that.refreshData()
				})
			},
			
			// activeDeletePostMessage(postMessageId){
			// 	var that = this;
			// 	that.deletePostMessageId = postMessageId;
			// 	that.MoreShow = true
			// 	var queryParam = {
			// 		postMessageId : that.deletePostMessageId
			// 	};
			// 	that.$u.get('/postMessage/deletePostMessage',queryParam).then(res=>{
			// 		that.refreshData();
			// 	})
				
			// },
			// activeDeleteComment(commentId){
			// 	var that = this;
			// 	that.deleteCommentId = commentId;
			// 	that.MoreShow = true
			// 	var queryParam = {
			// 		commentId : that.deleteCommentId
			// 	};
			// 	that.$u.get('/postMessage/deleteComment',queryParam).then(res=>{
			// 		that.refreshData();
			// 	})
				
			// },
			// selectClick(index) {
			// 	// console.log(index)
			// 	var that = this;
			// 	console.log("点击删除");
			// 	// if(that.current == 0){
			// 	// 	that.activeDeletePostMessage(that.postMessageList[that.postMessageIndex].id);
			// 	// }
			// 	// else if(that.current == 1){
			// 	// 	that.activeDeleteComment(that.commentList[that.commentIndex].id);
			// 	// }
				
			// 	this.MoreShow=false;
			// },
			// closePopUp(){
			// 	this.MoreShow=false;
			// },
			
			// openPopUp(index){
			// 	var that = this;
			// 	if(that.current == 0){
			// 		that.postMessageIndex = index;
			// 	}
			// 	else if(that.current == 1){
			// 		// that.fansIndex = index;
			// 		that.commentIndex = index;
			// 	}
				
			// 	that.MoreShow = true;
			// },
			
			nextPage(){
				var that = this;
				if(that.loadStatus == 'nomore'){
					return;
				}
				
				if(that.current == 0){
					that.pageNum = that.pageNum + 1 ;
					console.log("调用nextPage");
					console.log(that.pageNum);
					// this.findAllUserFavorites();
					that.findAllPostMessage();
				}
				
				if(that.current == 1){
					that.pageNum = that.pageNum + 1;
					console.log("调用nextPage");
					console.log(that.pageNum);
					that.findAllMyCommentByPage();
				}
				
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
						console.log("无图片");
					}
					// that.postMessageList.forEach((obj) => {
					//   console.log(obj.id);
					// });
				}
				
			},
			caculateHeight(){
				if(this.current==0){
					if(!this.haveImgFlag){
						if(this.postMessageList.length<=5){
							// console.log(0)
							return '70%';
						}else{
							// console.log(1)
							return 'auto';
						}
					}
					else{
						if(this.postMessageList.length<=1){
							// console.log(0)
							return '70%';
						}else{
							// var num=1;
							// console.log(num++);
							// console.log(1)
							return 'auto';
						}
					}
				}
				if(this.current==1){
					// console.log(1)
					if(this.commentList.length<=8){
						// console.log("1高度改变100%")
						return '90%';
						// return 'auto';
					}else{
						// console.log("1高度改变auto")
						return 'auto';
					}
				}
				
			},
			
			refreshData(){
				var that = this;
				that.pageNum = 1;
				that.loadStatus = 'loading';
				that.findOtherUserById();
				if(that.current == 0){
					that.findAllPostMessage();
				}
				else if(that.current == 1){
					that.findAllMyCommentByPage();
				}
			},
			
			goDetailComment(commentId){
				this.$u.route('/pages/home/detail-comment?commentId='+commentId)
			},
			
			goDetailPostMessage(postMessageId){
				this.$u.route('/pages/home/detail?postMessageId='+postMessageId)
			}
		},
		
	}
</script>

<style  lang="scss" scoped>
	.page{
		position: absolute;
		height: 100%;
		width: 100%;
		// background:linear-gradient(to top right,#cfffff,#F7FBFF,#fef6fe);
		background:linear-gradient(to right,#ddffff,#F7FBFF,#feeafe);
		// background:linear-gradient(to top right,#ffffff,#c2fffa,#d7f8ff,#f9f8ff,#ececf6,#ffffff,);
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
	
	.my{
		width: 100%;
		// background:linear-gradient(to top right,#e9fdff,#F7FBFF,#fffbfc);
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		// background-color: rebeccapurple;
		.subscribe-no{
			border-radius: 40rpx;
			background-color: white;
			padding-left: 60rpx;
			padding-right: 60rpx;
			height: 60rpx;
			margin-bottom: 20rpx;
			display: flex;
			align-items: center;
			justify-content: center;
		}
		.subscribe-yes{
			// background-color: #c5c7c7;
			background-color: rgba(182, 186, 185, 0.5);
			border-radius: 40rpx;
			padding-left: 60rpx;
			padding-right: 60rpx;
			height: 60rpx;
			margin-bottom: 20rpx;
			display: flex;
			align-items: center;
			justify-content: center;
		}
	}
	
	.avatar-image{
		margin-top: 40rpx;
		width: 120rpx;
		height: 120rpx;
		border-radius: 50%;
	}
	
	.title{
		margin-top: 20rpx;
		font-size: 16pt;
		// color: #2568E4;
		font-weight: bold;
	}
	
	.subscribe-and-fans{
		display: flex;
		margin-bottom: 20rpx;
		color: #b0b4b5;
		letter-spacing: 3rpx;
	}
	.subscribe{
	    margin-right: 16rpx;
	}
	.signature{
		margin-top: 10rpx;
		margin-bottom: 30rpx;
		// color: #EDEDF5;
		color: #b4b4b4;
	}
	
	.button{
		margin-bottom: 40rpx;
		border-radius: 80rpx;
		// border-style: solid;
		width: 250rpx;
		height: 55rpx;
		border-color: #F4F4F6;
		font-size: small;
		// color: #F7FBFF;
		background-color: #FFFFFF;
		
	}
	
	.time{
		// margin-left: 20rpx;
		display: flex;
		flex-direction: row;
		align-items: flex-end;
		
	}
	
	.time-day{
		font-size: 35rpx;
		font-weight: bold;
		
		// background-color: #E9ECFD;
		background:linear-gradient(to right,#c9f6ff,#e0feff,#ffd1ff);
		border-radius: 50%;
		padding-right: 10rpx;
	}
	
	.sub{
		// bar-width :60rpx;
		// scrollbar-gutter: 30rpx;
		// scrollbar-width: 40rpx;
		
	}
	
	.post-text{
		font-size: 10pt;
		margin-top: 20rpx;
		margin-bottom: 35rpx;
		// margin-right: 80rpx;
		max-width: 600rpx;
		// background-color: black;
	}
	
	.post-content{
		// margin-top: 20rpx;
		background-color: white;
		position: relative;
		// background-color: red;
		// background-color: #ffd1ff;
		border-top-left-radius: 50rpx;
		border-top-right-radius: 50rpx;
		display: flex;
		// height: 100%;
		flex-direction: column;
		// justify-content: center;
		align-items: center;
		// padding-bottom: 140rpx;
	}
	
	.white-board-part{
		width: 100%;
	}
	.loadmore-part{
		height: 160rpx;
		display: flex;
		align-items: center;
		// background-color: #ddffff;
	}
	.white-board{
		// margin-left: 20rpx;
		// margin-right: 40rpx;
		width: 100%;
		// background-color: white;
		// background-color: rebeccapurple;
	}
	
	.dividing-line{
		display: flex;
		justify-content: center;
		align-content: center;
		color: #E4E4E4;
	}
	
	
	
	.container{
		// width: 550rpx;
		// display: flex;
		// flex-direction: column;
		// align-items: center;
		// justify-content: center;
		
		margin-left: 30rpx;
		margin-right: 30rpx;
		min-width: 600rpx;
		// background-color: red;
		// background-color: #b4b4b4;
	}
	
	.container-image{
		width: 200rpx;
		height: 200rpx;
		border-radius: 20rpx;
		// background-color: #000;
	}
	.imagePart {
			display: flex;
			// height: 700rpx;
			// width: 100%;
			// background-color: saddlebrown;
			padding: 20rpx;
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
	
	.more{
		justify-content: flex-end; 
		font-size: 40rpx;
		margin-left: 400rpx;
		// margin-right: 100rpx;
	}
	
</style>
