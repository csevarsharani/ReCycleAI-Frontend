import {useState} from 'react';import {load,save} from '../utils/history';
export default function useHistory(){const [rows,set]=useState(load);
const update=next=>{set(next);save(next)};return [rows,update]}
