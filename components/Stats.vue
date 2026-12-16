<template>
	<div class="flex flex-col justify-between p-5 text-yellow-900 rounded-sm shadow-lg bg-yellow">
		<div class="flex items-center h-24">
			<div class="w-1/4 text-center">
				<img class="mx-auto stat-icon" src="~/assets/images/cloudy-outline.svg" alt="" />
			</div>
			<div>
				<p class="text-lg font-medium tracking-wide stat-info">{{ tempature }}°C</p>
				<p class="text-xs text-yellow-900 uppercase">{{ description }}</p>
			</div>
		</div>
		<div class="flex items-center h-24">
			<div class="w-1/4 text-center">
				<img class="mx-auto stat-icon" src="~/assets/images/people-outline.svg" alt="" />
			</div>
			<div>
				<p class="text-lg font-medium tracking-wide stat-info">1,543</p>
				<p class="text-xs text-yellow-900 uppercase">Population</p>
			</div>
		</div>
		<div class="flex items-center h-24">
			<div class="w-1/4 text-center">
				<img class="mx-auto stat-icon" src="~/assets/images/locate-outline.svg" alt="" />
			</div>
			<div>
				<p class="text-lg font-medium tracking-wide stat-info">52.543925 -6.957807</p>
				<p class="text-xs text-yellow-900 uppercase">Coordinates</p>
			</div>
		</div>
	</div>
</template>

<script>
import axios from 'axios'
let url = 'https://api.openweathermap.org/data/2.5/weather?id=2963905&units=metric&APPID='
let key = 'e8368e8bc7f7b7aff54fd8cb7a184839'

export default {
	data() {
		return {
			tempature: '',
			description: ''
		}
	},
	beforeMount() {
		axios.get(url + key).then((res) => {
			this.tempature = res.data.main.temp
			this.description = res.data.weather[0].description
		})
	}
}
</script>

<style  scoped>
.text-yellow-darkest {
	color: var(--color-brand-yellow-ink);
}
.bg-yellow {
	background-color: var(--color-stat-surface);
}
.stat-icon {
	width: 42px;
	height: 42px;
	filter: drop-shadow(0 1px 0.5px var(--color-shadow-gold));
}
.stat-info {
	color: var(--color-surface-white);
	text-shadow: 0 1px 1px var(--color-shadow-gold);
	line-height: 1.25;
}
</style>
