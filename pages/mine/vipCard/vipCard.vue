<template>
	<view class="page">
		<!-- 导航栏 -->
		<u-navbar placeholder
		 ref="navbar"
		:safeAreaInsetTop="true"
		>
			<view slot="left" class="" @click="goBackMine()">
				<u-icon name="arrow-left" size="20"></u-icon>
			</view>
			<view slot="center" class="nav-center">
				猪猪卡
			</view>
		</u-navbar>
		<!-- 弹出层：筛选 -->
		<u-popup mode="top" @close="closePopup" :show="show_popup">
			<view class="popup">
				<view class="filter_content" v-for="keyword in filter_keywords" @click="chooseKeyword(keyword)">
					<view class="filter_content_text" :style="{width: (keyword.length * 26) + 'rpx', background:'white'}" v-if="getKey()!=keyword">{{keyword}}</view>
					<view class="filter_content_text" :style="{width: (keyword.length * 26) + 'rpx', background:'pink'}" v-if="getKey()==keyword">{{keyword}}</view>
				</view>
			</view>
		</u-popup>
		<!-- 顶端标签 -->
		<view class="tab_bar_box">
			<view class="tab_bar">
				<view class="left_image_text">
					<u-icon name="map" height="24rpx" width="24rpx" />
					<text class="tab_bar_text">{{ location_string }}</text>
				</view>
				<view class="right_image_text" @click="openPopup">
					<u-icon name="/static/img/icon/filter.png" height="32rpx" width="32rpx" />
					<text class="filter_text">筛选</text>
				</view>
			</view>
		</view>
		<view class="shops_list_box">
			<view class="shop_card_container">
				<image class="shop_banner" :src="banner_url" />
				<view class="shop_card" v-for="shop in shops" @click="goShop(shop.id)">
					<image class="shop_image" :src="shop.image"></image>
						
					<view class="location_box">
						<view class="location_box_inner">
							<u-icon name="/static/img/icon/location.png" height="32rpx" width="32rpx" />
							<text class="location_box_text">{{ shop.location }}</text>
						</view>
					</view>
					<view class="shop_card_text">
						<text class="shop_text_a">{{ shop.name }}</text>
						<text class="shop_text_b">福利：{{ shop.price }}</text>
					</view>
				</view>
			</view>
		</view>
		<!-- 会员码按钮 -->
		<view class="qr_buttom_area" @click="goQrcode()">
			<u-icon size="48rpx" name="/static/img/icon/coloredQrcode.png"/>
			<text style="left: 16rpx;" id="qrcode_text">会员码</text>
		</view>
	</view>
</template>
<script>
	function parse_shops(raw_data) {
		let shops = []
		raw_data.forEach(ele => {
			shops.push({
				"id": ele.id,
				"name": ele.name,
				"image": ele.images.split(',')[0],
				"location": ele.location,
				"price": ele.price
			})
		})
		console.log(shops)
		return shops;
	}
	export default {
		data() {
			return {
				location_string: "南京工业大学",
				filter_keywords: ["全部"],
				shops:[],
				banner_url: "https://njtechbbs-1319318112.cos.ap-nanjing.myqcloud.com/%20%E5%95%86%E5%BA%97/banner.jpg",
				show_popup: false,
				keyword: ""
			}
		},
		async onLoad() {
			await this.request_and_update(5)
			let keys = await this.$u.get(`/shops/keys`)
			keys.data.content.forEach(ele => {
				this.filter_keywords.push(ele.name)
			})
		},
		async onReachBottom() {
			uni.$u.throttle(async () => {
				await this.request_and_update(5)
			}, 100)
			// this.request_and_update(5)
		},
		methods: {
			goBackMine() {
				uni.navigateBack({
					delta: 1
				})
			},
			closePopup() {
				this.show_popup = false
			},
			openPopup() {
				this.show_popup = true
			},
			chooseKeyword(keyword,dom_node) {
				if(keyword == "全部") {
					this.keyword = ""
					this.shops = []
					this.request_and_update(5)
					return
				}
				this.shops = []
				this.keyword = keyword
				this.request_and_update(5)
			},
			getKey() {
				return this.keyword;
			},
			goShop(id) {
				uni.navigateTo({
					url: `/pages/mine/vipCard/shop/shop?id=${id}`
				})
			},
			async request_and_update(size) {
				let resp
				if (this.keyword.length == 0) {
					resp = await this.$u.get(`/shops/all?offset=${this.shops.length}&size=${size}`)
				} else {
					resp = await this.$u.get(`/shops/by_keyword/${this.keyword}?offset=${this.shops.length}&size=${size}`)
				}
				parse_shops(resp.data.content).forEach(ele => {
					console.log("new ele pushed")
					this.shops.push(ele)
				})
				console.log(this.shops)
			},
			goQrcode() {
				uni.navigateTo({
					url: "/pages/mine/vipCard/VipQrcode/VipQrcode"
				})
			}
		}
	}
</script>
<style>
@import "tab_bar.css";
@import "shop_card.css";
.popup {
	padding-top: 200rpx;
	height: 200rpx;
	width: 100vw;
	display: flex;
	flex-direction: row;
	flex-wrap: wrap;
}
.filter_content {
	font-size: 24rpx;
	font-weight: 400;
	border-radius: 30rpx;
	margin: 8rpx;
	height: 60rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	padding-left: 6rpx;
	padding-right: 6rpx;
	// background: linear-gradient(to right, #aafff8, #f0b6dd);
	background:linear-gradient(to right,#d8fcff,#e3f7ff,#f2f1ff,#fbedfd);
	/* background-size: 100% 100%; */
}
.filter_content_text {
	color: #666971;
	border-radius: 30rpx;
	/* background-color: white; */
	
	height: 80%;
	display: flex;
	padding-left: 10rpx;
	padding-right: 10rpx;
	justify-content: center;
	align-items: center;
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
.page {
	/* background: linear-gradient( 230deg, rgba(255,229,229,0.3) 12%, rgba(194,252,254,0.3) 41%, rgba(194,252,254,0.036) 56%); */
	background-image:url(https://njtechbbs-1319318112.cos.ap-nanjing.myqcloud.com/9ff23a5738ec45566db4ff187b0f1194.png);
	background-size: 100% 100%;
	padding: 0; 
	border: 0;
	margin: 0;
}
/* 会有码 */
.qr_buttom_area {
	position: fixed;
	left: 536rpx;
	bottom: 154rpx;
	background-color: whitesmoke;
	width: 214rpx;
	height: 88rpx;
	border-radius: 228rpx  0rpx  0rpx  228rpx;
	
	display: flex;
	justify-content: center;
	align-items: center;
}

#qrcode_text {
	width: 84rpx;
	height: 40rpx;
	font-family: PingFang SC, PingFang SC;
	font-weight: 800;
	font-size: 28rpx;
	color: #3D3D3D;
	line-height: 40rpx;
	text-align: left;
	font-style: normal;
	text-transform: none;
}
</style>