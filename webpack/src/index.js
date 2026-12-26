import './style.css'
import './styles.less'
import './style.scss'
import rosesImg from './img/roses.jpg'
import { capitalize } from 'lodash-es'

const title = document.getElementById('title')
if (title) {
  title.textContent = capitalize(title.textContent)
}

const img = document.getElementById('roses')
if (img) {
  img.src = rosesImg
}