import './style.scss'
import rosesImg from './img/roses.jpg'
import { capitalize } from 'lodash-es'

const title = document.getElementById('title')
title.textContent = capitalize(title.textContent)

const img = document.getElementById('roses')
img.src = rosesImg