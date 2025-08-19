<template>
	<view class="contact-us">
		<!-- #ifdef MP-WEIXIN -->
		<u-navbar placeholder
		 ref="navbar"
		:safeAreaInsetTop="true"
		>
			<view slot="left" class="" @click="goBack()">
				<u-icon name="arrow-left" size="20"></u-icon>
			</view>
			<view slot="center" class="nav-center">
				
			</view>
		</u-navbar>
		<!-- #endif -->
		<view>
			<!-- <image class="img-header mr-10"
			:src="getContactUsImgUrl()" 
			mode="aspectFill" >
				
			</image> -->
			<image class="img-header" :src="getOfficialAccountImgUrl()" mode="widthFix" lazy-load @click="handlePreview()"
				></image>
		</view>
		
		
	</view>
</template>

<script>
	export default {
		data() {
			return {
				imgUrl:'',
			}
		},
		// 监听导航栏按钮点击
		onNavigationBarButtonTap() {
			this.goSet()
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
		onLoad() {
			this.findOfficialAccountImgUrl();
		},
		methods: {
			handlePreview() {
				let img = [];
				img[0] = this.imgUrl;
				uni.previewImage({
					current: 0,
					urls: img,
					
				})
			},
			findOfficialAccountImgUrl(){
				this.$u.get("/systemSetting/findAppOfficialAccountImg").then(res=>{
					console.log(res.data)
					this.imgUrl=res.data
					// return res.data;
				})
			},
			getOfficialAccountImgUrl(){
				return this.imgUrl;
			},
			goBack(){
				uni.navigateBack({
				    delta: 1 // 返回上一个页面，可以根据需要调整 delta 的值
				  });
				
			},
		},
		
		
	}
</script>

<style lang="scss" scoped>
	::v-deep.u-action-sheet__item-wrap {
			overflow: auto;
			max-height: 80vh;
		}
	.contact-us{
		position: absolute;
		height: 100%;
		width: 100%;
		// background:linear-gradient(to top right,#cfffff,#F7FBFF,#fef6fe);
		background:linear-gradient(to right,#ddffff,#F7FBFF,#feeafe);
		
	}
	.img-header {
		width: 750rpx;
		height: 100%;
		
		// background-color: rebeccapurple;
		// margin-left: 10rpx;
		// margin-top: 10rpx;
	}
	
</style>