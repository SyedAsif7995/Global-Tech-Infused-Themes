import { useParams } from "react-router-dom";
import HotelCard from "../components/HotelCard";
function CollegePage() {
  const { name } = useParams();

  const nearbyHotels = {
    "University of Oxford": [
      { id: 1, name: "The Randolph Hotel", image: "https://tse3.mm.bing.net/th/id/OIP.6mVk-rK8Q-E4nMpiRWx8dgHaE8?pid=Api&P=0&h=180" },
      { id: 2, name: "Old Parsonage Hotel", image: "https://tse3.mm.bing.net/th/id/OIP.nZq-DkZte6GztPU9YQy2rAHaE7?pid=Api&P=0&h=180" },
      { id: 3, name: "Malmaison Oxford", image: "https://tse3.mm.bing.net/th/id/OIP.z5oTqRehA3OMI48HrBBrfwHaE8?pid=Api&P=0&h=180" },
      { id: 4, name: "Vanbrugh House Hotel", image: "https://tse3.mm.bing.net/th/id/OIP._sb5Aj6BEmt8vVJPMg0NlgHaE8?pid=Api&P=0&h=180" },
      { id: 5, name: "The Porterhouse Grill", image: "https://tse3.mm.bing.net/th/id/OIP.WYh1nYxe8t2r1gx3kJK9vAHaE7?pid=Api&P=0&h=180" },
    ],
    "University of Cambridge": [
      { id: 1, name: "The Randolph Hotel", image: "https://tse3.mm.bing.net/th/id/OIP.6mVk-rK8Q-E4nMpiRWx8dgHaE8?pid=Api&P=0&h=180" },
      { id: 2, name: "Old Parsonage Hotel", image: "https://tse3.mm.bing.net/th/id/OIP.nZq-DkZte6GztPU9YQy2rAHaE7?pid=Api&P=0&h=180" },
      { id: 3, name: "Malmaison Oxford", image: "https://tse3.mm.bing.net/th/id/OIP.z5oTqRehA3OMI48HrBBrfwHaE8?pid=Api&P=0&h=180" },
      { id: 4, name: "Vanbrugh House Hotel", image: "https://tse3.mm.bing.net/th/id/OIP._sb5Aj6BEmt8vVJPMg0NlgHaE8?pid=Api&P=0&h=180" },
      { id: 5, name: "The Porterhouse Grill", image: "https://tse3.mm.bing.net/th/id/OIP.WYh1nYxe8t2r1gx3kJK9vAHaE7?pid=Api&P=0&h=180" },
    ],
    "Imperial College London": [
      { id: 1, name: "The Randolph Hotel", image: "https://tse3.mm.bing.net/th/id/OIP.6mVk-rK8Q-E4nMpiRWx8dgHaE8?pid=Api&P=0&h=180" },
      { id: 2, name: "Old Parsonage Hotel", image: "https://tse3.mm.bing.net/th/id/OIP.nZq-DkZte6GztPU9YQy2rAHaE7?pid=Api&P=0&h=180" },
      { id: 3, name: "Malmaison Oxford", image: "https://tse3.mm.bing.net/th/id/OIP.z5oTqRehA3OMI48HrBBrfwHaE8?pid=Api&P=0&h=180" },
      { id: 4, name: "Vanbrugh House Hotel", image: "https://tse3.mm.bing.net/th/id/OIP._sb5Aj6BEmt8vVJPMg0NlgHaE8?pid=Api&P=0&h=180" },
      { id: 5, name: "The Porterhouse Grill", image: "https://tse3.mm.bing.net/th/id/OIP.WYh1nYxe8t2r1gx3kJK9vAHaE7?pid=Api&P=0&h=180" },
    ],
    "University College London": [
      { id: 1, name: "The Randolph Hotel", image: "https://tse3.mm.bing.net/th/id/OIP.6mVk-rK8Q-E4nMpiRWx8dgHaE8?pid=Api&P=0&h=180" },
      { id: 2, name: "Old Parsonage Hotel", image: "https://tse3.mm.bing.net/th/id/OIP.nZq-DkZte6GztPU9YQy2rAHaE7?pid=Api&P=0&h=180" },
      { id: 3, name: "Malmaison Oxford", image: "https://tse3.mm.bing.net/th/id/OIP.z5oTqRehA3OMI48HrBBrfwHaE8?pid=Api&P=0&h=180" },
      { id: 4, name: "Vanbrugh House Hotel", image: "https://tse3.mm.bing.net/th/id/OIP._sb5Aj6BEmt8vVJPMg0NlgHaE8?pid=Api&P=0&h=180" },
      { id: 5, name: "The Porterhouse Grill", image: "https://tse3.mm.bing.net/th/id/OIP.WYh1nYxe8t2r1gx3kJK9vAHaE7?pid=Api&P=0&h=180" },
    ],
    "University of Edinburgh": [
      { id: 1, name: "The Randolph Hotel", image: "https://tse3.mm.bing.net/th/id/OIP.6mVk-rK8Q-E4nMpiRWx8dgHaE8?pid=Api&P=0&h=180" },
      { id: 2, name: "Old Parsonage Hotel", image: "https://tse3.mm.bing.net/th/id/OIP.nZq-DkZte6GztPU9YQy2rAHaE7?pid=Api&P=0&h=180" },
      { id: 3, name: "Malmaison Oxford", image: "https://tse3.mm.bing.net/th/id/OIP.z5oTqRehA3OMI48HrBBrfwHaE8?pid=Api&P=0&h=180" },
      { id: 4, name: "Vanbrugh House Hotel", image: "https://tse3.mm.bing.net/th/id/OIP._sb5Aj6BEmt8vVJPMg0NlgHaE8?pid=Api&P=0&h=180" },
      { id: 5, name: "The Porterhouse Grill", image: "https://tse3.mm.bing.net/th/id/OIP.WYh1nYxe8t2r1gx3kJK9vAHaE7?pid=Api&P=0&h=180" },
    ],
    "University of Sydney": [
      { id: 1, name: "Four Seasons Sydney", image: "https://tse3.mm.bing.net/th/id/OIP.eVvMuRRC5JkT9vXbzKKw5AHaE7?pid=Api&P=0&h=180" },
      { id: 2, name: "The Langham Sydney", image: "https://tse2.mm.bing.net/th/id/OIP.M2mlR6tI8hYCr3O4W8sW_AHaE8?pid=Api&P=0&h=180" },
      { id: 3, name: "Park Hyatt Sydney", image: "https://tse3.mm.bing.net/th/id/OIP.-k1mKOA5Nn4sGr3ZDhR8eAHaE7?pid=Api&P=0&h=180" },
      { id: 4, name: "Pullman Quay Grand", image: "https://tse3.mm.bing.net/th/id/OIP.5y2p7Q6D_1hbUJMMzMeLkAHaE8?pid=Api&P=0&h=180" },
      { id: 5, name: "InterContinental Sydney", image: "https://tse2.mm.bing.net/th/id/OIP.k2yYVmlPn8AIyM5ZaUjC0wHaE7?pid=Api&P=0&h=180" },
    ],
    "Monash University": [
      { id: 1, name: "Four Seasons Sydney", image: "https://tse3.mm.bing.net/th/id/OIP.eVvMuRRC5JkT9vXbzKKw5AHaE7?pid=Api&P=0&h=180" },
      { id: 2, name: "The Langham Sydney", image: "https://tse2.mm.bing.net/th/id/OIP.M2mlR6tI8hYCr3O4W8sW_AHaE8?pid=Api&P=0&h=180" },
      { id: 3, name: "Park Hyatt Sydney", image: "https://tse3.mm.bing.net/th/id/OIP.-k1mKOA5Nn4sGr3ZDhR8eAHaE7?pid=Api&P=0&h=180" },
      { id: 4, name: "Pullman Quay Grand", image: "https://tse3.mm.bing.net/th/id/OIP.5y2p7Q6D_1hbUJMMzMeLkAHaE8?pid=Api&P=0&h=180" },
      { id: 5, name: "InterContinental Sydney", image: "https://tse2.mm.bing.net/th/id/OIP.k2yYVmlPn8AIyM5ZaUjC0wHaE7?pid=Api&P=0&h=180" },
    ],
    "University of Melbourne": [
      { id: 1, name: "Four Seasons Sydney", image: "https://tse3.mm.bing.net/th/id/OIP.eVvMuRRC5JkT9vXbzKKw5AHaE7?pid=Api&P=0&h=180" },
      { id: 2, name: "The Langham Sydney", image: "https://tse2.mm.bing.net/th/id/OIP.M2mlR6tI8hYCr3O4W8sW_AHaE8?pid=Api&P=0&h=180" },
      { id: 3, name: "Park Hyatt Sydney", image: "https://tse3.mm.bing.net/th/id/OIP.-k1mKOA5Nn4sGr3ZDhR8eAHaE7?pid=Api&P=0&h=180" },
      { id: 4, name: "Pullman Quay Grand", image: "https://tse3.mm.bing.net/th/id/OIP.5y2p7Q6D_1hbUJMMzMeLkAHaE8?pid=Api&P=0&h=180" },
      { id: 5, name: "InterContinental Sydney", image: "https://tse2.mm.bing.net/th/id/OIP.k2yYVmlPn8AIyM5ZaUjC0wHaE7?pid=Api&P=0&h=180" },
    ],
    "Queensland University": [
      { id: 1, name: "Four Seasons Sydney", image: "https://tse3.mm.bing.net/th/id/OIP.eVvMuRRC5JkT9vXbzKKw5AHaE7?pid=Api&P=0&h=180" },
      { id: 2, name: "The Langham Sydney", image: "https://tse2.mm.bing.net/th/id/OIP.M2mlR6tI8hYCr3O4W8sW_AHaE8?pid=Api&P=0&h=180" },
      { id: 3, name: "Park Hyatt Sydney", image: "https://tse3.mm.bing.net/th/id/OIP.-k1mKOA5Nn4sGr3ZDhR8eAHaE7?pid=Api&P=0&h=180" },
      { id: 4, name: "Pullman Quay Grand", image: "https://tse3.mm.bing.net/th/id/OIP.5y2p7Q6D_1hbUJMMzMeLkAHaE8?pid=Api&P=0&h=180" },
      { id: 5, name: "InterContinental Sydney", image: "https://tse2.mm.bing.net/th/id/OIP.k2yYVmlPn8AIyM5ZaUjC0wHaE7?pid=Api&P=0&h=180" },
    ],
    "UNSW Sydney": [
      { id: 1, name: "Four Seasons Sydney", image: "https://tse3.mm.bing.net/th/id/OIP.eVvMuRRC5JkT9vXbzKKw5AHaE7?pid=Api&P=0&h=180" },
      { id: 2, name: "The Langham Sydney", image: "https://tse2.mm.bing.net/th/id/OIP.M2mlR6tI8hYCr3O4W8sW_AHaE8?pid=Api&P=0&h=180" },
      { id: 3, name: "Park Hyatt Sydney", image: "https://tse3.mm.bing.net/th/id/OIP.-k1mKOA5Nn4sGr3ZDhR8eAHaE7?pid=Api&P=0&h=180" },
      { id: 4, name: "Pullman Quay Grand", image: "https://tse3.mm.bing.net/th/id/OIP.5y2p7Q6D_1hbUJMMzMeLkAHaE8?pid=Api&P=0&h=180" },
      { id: 5, name: "InterContinental Sydney", image: "https://tse2.mm.bing.net/th/id/OIP.k2yYVmlPn8AIyM5ZaUjC0wHaE7?pid=Api&P=0&h=180" },
    ],
   "University of Tokyo": [
  { id: 1, name: "Park Hyatt Tokyo", image: "https://tse2.mm.bing.net/th/id/OIP.tsw7KHyKypk1pIYzjZpv6AHaE8?pid=Api&P=0&h=180" },
  { id: 2, name: "The Ritz-Carlton, Tokyo", image: "https://tse1.mm.bing.net/th/id/OIP.hJxPC_3LBZlDjoxxk0wCFQHaE8?pid=Api&P=0&h=180" },
  { id: 3, name: "Aman Tokyo", image: "https://tse2.mm.bing.net/th/id/OIP.5RGRVmmF-azU0sW0zE4L4gHaE8?pid=Api&P=0&h=180" },
  { id: 4, name: "Hoshinoya Kyoto", image: "https://tse1.mm.bing.net/th/id/OIP.j4Ue4fQEDm8k1NYlMcRnJwHaE8?pid=Api&P=0&h=180" },
  { id: 5, name: "Conrad Osaka", image: "https://tse3.mm.bing.net/th/id/OIP.cVhzD9zMOkK8FQbxLxMphgHaE8?pid=Api&P=0&h=180" },
],
 "Kyoto University": [
  { id: 1, name: "Park Hyatt Tokyo", image: "https://tse2.mm.bing.net/th/id/OIP.tsw7KHyKypk1pIYzjZpv6AHaE8?pid=Api&P=0&h=180" },
  { id: 2, name: "The Ritz-Carlton, Tokyo", image: "https://tse1.mm.bing.net/th/id/OIP.hJxPC_3LBZlDjoxxk0wCFQHaE8?pid=Api&P=0&h=180" },
  { id: 3, name: "Aman Tokyo", image: "https://tse2.mm.bing.net/th/id/OIP.5RGRVmmF-azU0sW0zE4L4gHaE8?pid=Api&P=0&h=180" },
  { id: 4, name: "Hoshinoya Kyoto", image: "https://tse1.mm.bing.net/th/id/OIP.j4Ue4fQEDm8k1NYlMcRnJwHaE8?pid=Api&P=0&h=180" },
  { id: 5, name: "Conrad Osaka", image: "https://tse3.mm.bing.net/th/id/OIP.cVhzD9zMOkK8FQbxLxMphgHaE8?pid=Api&P=0&h=180" },
],
 "Osaka University": [
  { id: 1, name: "Park Hyatt Tokyo", image: "https://tse2.mm.bing.net/th/id/OIP.tsw7KHyKypk1pIYzjZpv6AHaE8?pid=Api&P=0&h=180" },
  { id: 2, name: "The Ritz-Carlton, Tokyo", image: "https://tse1.mm.bing.net/th/id/OIP.hJxPC_3LBZlDjoxxk0wCFQHaE8?pid=Api&P=0&h=180" },
  { id: 3, name: "Aman Tokyo", image: "https://tse2.mm.bing.net/th/id/OIP.5RGRVmmF-azU0sW0zE4L4gHaE8?pid=Api&P=0&h=180" },
  { id: 4, name: "Hoshinoya Kyoto", image: "https://tse1.mm.bing.net/th/id/OIP.j4Ue4fQEDm8k1NYlMcRnJwHaE8?pid=Api&P=0&h=180" },
  { id: 5, name: "Conrad Osaka", image: "https://tse3.mm.bing.net/th/id/OIP.cVhzD9zMOkK8FQbxLxMphgHaE8?pid=Api&P=0&h=180" },
],
"Tohoku University": [
  { id: 1, name: "Park Hyatt Tokyo", image: "https://tse2.mm.bing.net/th/id/OIP.tsw7KHyKypk1pIYzjZpv6AHaE8?pid=Api&P=0&h=180" },
  { id: 2, name: "The Ritz-Carlton, Tokyo", image: "https://tse1.mm.bing.net/th/id/OIP.hJxPC_3LBZlDjoxxk0wCFQHaE8?pid=Api&P=0&h=180" },
  { id: 3, name: "Aman Tokyo", image: "https://tse2.mm.bing.net/th/id/OIP.5RGRVmmF-azU0sW0zE4L4gHaE8?pid=Api&P=0&h=180" },
  { id: 4, name: "Hoshinoya Kyoto", image: "https://tse1.mm.bing.net/th/id/OIP.j4Ue4fQEDm8k1NYlMcRnJwHaE8?pid=Api&P=0&h=180" },
  { id: 5, name: "Conrad Osaka", image: "https://tse3.mm.bing.net/th/id/OIP.cVhzD9zMOkK8FQbxLxMphgHaE8?pid=Api&P=0&h=180" },
],
"Tokyo Institute of Technology" : [
  { id: 1, name: "Park Hyatt Tokyo", image: "https://tse2.mm.bing.net/th/id/OIP.tsw7KHyKypk1pIYzjZpv6AHaE8?pid=Api&P=0&h=180" },
  { id: 2, name: "The Ritz-Carlton, Tokyo", image: "https://tse1.mm.bing.net/th/id/OIP.hJxPC_3LBZlDjoxxk0wCFQHaE8?pid=Api&P=0&h=180" },
  { id: 3, name: "Aman Tokyo", image: "https://tse2.mm.bing.net/th/id/OIP.5RGRVmmF-azU0sW0zE4L4gHaE8?pid=Api&P=0&h=180" },
  { id: 4, name: "Hoshinoya Kyoto", image: "https://tse1.mm.bing.net/th/id/OIP.j4Ue4fQEDm8k1NYlMcRnJwHaE8?pid=Api&P=0&h=180" },
  { id: 5, name: "Conrad Osaka", image: "https://tse3.mm.bing.net/th/id/OIP.cVhzD9zMOkK8FQbxLxMphgHaE8?pid=Api&P=0&h=180" },
],

"Lomonosov Moscow State University": [
  { id: 1, name: "Fairmont Banff Springs", image: "https://tse4.mm.bing.net/th/id/OIP.K2eCPlCVkI7lyO4W_M1oHgHaE8?pid=Api&P=0&h=180" },
  { id: 2, name: "Fairmont Château Frontenac", image: "https://tse3.mm.bing.net/th/id/OIP.GU7N9FPaQy6YQ8aW9QheHwHaE8?pid=Api&P=0&h=180" },
  { id: 3, name: "The Ritz-Carlton, Toronto", image: "https://tse3.mm.bing.net/th/id/OIP.5Yg4oI3AkO0G4yX6BrR8SwHaE8?pid=Api&P=0&h=180" },
  { id: 4, name: "Rosewood Hotel Georgia", image: "https://tse2.mm.bing.net/th/id/OIP.L0_s8sH5hLqjcvJQeQ6JQgHaE8?pid=Api&P=0&h=180" },
  { id: 5, name: "Fogo Island Inn", image: "https://tse3.mm.bing.net/th/id/OIP.mYwLUee8eXgjkxXyXnXhygHaE8?pid=Api&P=0&h=180" },
],

"Saint Petersburg State University": [
  { id: 1, name: "Fairmont Banff Springs", image: "https://tse4.mm.bing.net/th/id/OIP.K2eCPlCVkI7lyO4W_M1oHgHaE8?pid=Api&P=0&h=180" },
  { id: 2, name: "Fairmont Château Frontenac", image: "https://tse3.mm.bing.net/th/id/OIP.GU7N9FPaQy6YQ8aW9QheHwHaE8?pid=Api&P=0&h=180" },
  { id: 3, name: "The Ritz-Carlton, Toronto", image: "https://tse3.mm.bing.net/th/id/OIP.5Yg4oI3AkO0G4yX6BrR8SwHaE8?pid=Api&P=0&h=180" },
  { id: 4, name: "Rosewood Hotel Georgia", image: "https://tse2.mm.bing.net/th/id/OIP.L0_s8sH5hLqjcvJQeQ6JQgHaE8?pid=Api&P=0&h=180" },
  { id: 5, name: "Fogo Island Inn", image: "https://tse3.mm.bing.net/th/id/OIP.mYwLUee8eXgjkxXyXnXhygHaE8?pid=Api&P=0&h=180" },
],

"Novosibirsk State University": [
  { id: 1, name: "Fairmont Banff Springs", image: "https://tse4.mm.bing.net/th/id/OIP.K2eCPlCVkI7lyO4W_M1oHgHaE8?pid=Api&P=0&h=180" },
  { id: 2, name: "Fairmont Château Frontenac", image: "https://tse3.mm.bing.net/th/id/OIP.GU7N9FPaQy6YQ8aW9QheHwHaE8?pid=Api&P=0&h=180" },
  { id: 3, name: "The Ritz-Carlton, Toronto", image: "https://tse3.mm.bing.net/th/id/OIP.5Yg4oI3AkO0G4yX6BrR8SwHaE8?pid=Api&P=0&h=180" },
  { id: 4, name: "Rosewood Hotel Georgia", image: "https://tse2.mm.bing.net/th/id/OIP.L0_s8sH5hLqjcvJQeQ6JQgHaE8?pid=Api&P=0&h=180" },
  { id: 5, name: "Fogo Island Inn", image: "https://tse3.mm.bing.net/th/id/OIP.mYwLUee8eXgjkxXyXnXhygHaE8?pid=Api&P=0&h=180" },
],


"Tomsk State University": [
  { id: 1, name: "Fairmont Banff Springs", image: "https://tse4.mm.bing.net/th/id/OIP.K2eCPlCVkI7lyO4W_M1oHgHaE8?pid=Api&P=0&h=180" },
  { id: 2, name: "Fairmont Château Frontenac", image: "https://tse3.mm.bing.net/th/id/OIP.GU7N9FPaQy6YQ8aW9QheHwHaE8?pid=Api&P=0&h=180" },
  { id: 3, name: "The Ritz-Carlton, Toronto", image: "https://tse3.mm.bing.net/th/id/OIP.5Yg4oI3AkO0G4yX6BrR8SwHaE8?pid=Api&P=0&h=180" },
  { id: 4, name: "Rosewood Hotel Georgia", image: "https://tse2.mm.bing.net/th/id/OIP.L0_s8sH5hLqjcvJQeQ6JQgHaE8?pid=Api&P=0&h=180" },
  { id: 5, name: "Fogo Island Inn", image: "https://tse3.mm.bing.net/th/id/OIP.mYwLUee8eXgjkxXyXnXhygHaE8?pid=Api&P=0&h=180" },
],

"Moscow Institute of Physics and Technology": [
  { id: 1, name: "Fairmont Banff Springs", image: "https://tse4.mm.bing.net/th/id/OIP.K2eCPlCVkI7lyO4W_M1oHgHaE8?pid=Api&P=0&h=180" },
  { id: 2, name: "Fairmont Château Frontenac", image: "https://tse3.mm.bing.net/th/id/OIP.GU7N9FPaQy6YQ8aW9QheHwHaE8?pid=Api&P=0&h=180" },
  { id: 3, name: "The Ritz-Carlton, Toronto", image: "https://tse3.mm.bing.net/th/id/OIP.5Yg4oI3AkO0G4yX6BrR8SwHaE8?pid=Api&P=0&h=180" },
  { id: 4, name: "Rosewood Hotel Georgia", image: "https://tse2.mm.bing.net/th/id/OIP.L0_s8sH5hLqjcvJQeQ6JQgHaE8?pid=Api&P=0&h=180" },
  { id: 5, name: "Fogo Island Inn", image: "https://tse3.mm.bing.net/th/id/OIP.mYwLUee8eXgjkxXyXnXhygHaE8?pid=Api&P=0&h=180" },
],


 "McGill University": [
  { id: 1, name: "Four Seasons Hotel Moscow", image: "https://tse2.mm.bing.net/th/id/OIP.vWj1Tb_7RmgmEpCbtAAjOQHaE8?pid=Api&P=0&h=180" },
  { id: 2, name: "Hotel Metropol Moscow", image: "https://tse2.mm.bing.net/th/id/OIP._8jOjxA4CHbWJwSTIvxVawHaE8?pid=Api&P=0&h=180" },
  { id: 3, name: "Belmond Grand Hotel Europe", image: "https://tse4.mm.bing.net/th/id/OIP.mWtfHuJcD0qXnFqVtkTkGgHaE8?pid=Api&P=0&h=180" },
  { id: 4, name: "Ararat Park Hyatt Moscow", image: "https://tse3.mm.bing.net/th/id/OIP.qfZAw8RfALtBSAvzSK5hhgHaE8?pid=Api&P=0&h=180" },
  { id: 5, name: "Lotte Hotel St. Petersburg", image: "https://tse1.mm.bing.net/th/id/OIP.0M_4z4H4h7qYoRJBRgKppAHaE8?pid=Api&P=0&h=180" },
],
 "University of British Columbia": [
  { id: 1, name: "Four Seasons Hotel Moscow", image: "https://tse2.mm.bing.net/th/id/OIP.vWj1Tb_7RmgmEpCbtAAjOQHaE8?pid=Api&P=0&h=180" },
  { id: 2, name: "Hotel Metropol Moscow", image: "https://tse2.mm.bing.net/th/id/OIP._8jOjxA4CHbWJwSTIvxVawHaE8?pid=Api&P=0&h=180" },
  { id: 3, name: "Belmond Grand Hotel Europe", image: "https://tse4.mm.bing.net/th/id/OIP.mWtfHuJcD0qXnFqVtkTkGgHaE8?pid=Api&P=0&h=180" },
  { id: 4, name: "Ararat Park Hyatt Moscow", image: "https://tse3.mm.bing.net/th/id/OIP.qfZAw8RfALtBSAvzSK5hhgHaE8?pid=Api&P=0&h=180" },
  { id: 5, name: "Lotte Hotel St. Petersburg", image: "https://tse1.mm.bing.net/th/id/OIP.0M_4z4H4h7qYoRJBRgKppAHaE8?pid=Api&P=0&h=180" },
],
"University of Alberta": [
  { id: 1, name: "Four Seasons Hotel Moscow", image: "https://tse2.mm.bing.net/th/id/OIP.vWj1Tb_7RmgmEpCbtAAjOQHaE8?pid=Api&P=0&h=180" },
  { id: 2, name: "Hotel Metropol Moscow", image: "https://tse2.mm.bing.net/th/id/OIP._8jOjxA4CHbWJwSTIvxVawHaE8?pid=Api&P=0&h=180" },
  { id: 3, name: "Belmond Grand Hotel Europe", image: "https://tse4.mm.bing.net/th/id/OIP.mWtfHuJcD0qXnFqVtkTkGgHaE8?pid=Api&P=0&h=180" },
  { id: 4, name: "Ararat Park Hyatt Moscow", image: "https://tse3.mm.bing.net/th/id/OIP.qfZAw8RfALtBSAvzSK5hhgHaE8?pid=Api&P=0&h=180" },
  { id: 5, name: "Lotte Hotel St. Petersburg", image: "https://tse1.mm.bing.net/th/id/OIP.0M_4z4H4h7qYoRJBRgKppAHaE8?pid=Api&P=0&h=180" },
],
"McMaster University": [
  { id: 1, name: "Four Seasons Hotel Moscow", image: "https://tse2.mm.bing.net/th/id/OIP.vWj1Tb_7RmgmEpCbtAAjOQHaE8?pid=Api&P=0&h=180" },
  { id: 2, name: "Hotel Metropol Moscow", image: "https://tse2.mm.bing.net/th/id/OIP._8jOjxA4CHbWJwSTIvxVawHaE8?pid=Api&P=0&h=180" },
  { id: 3, name: "Belmond Grand Hotel Europe", image: "https://tse4.mm.bing.net/th/id/OIP.mWtfHuJcD0qXnFqVtkTkGgHaE8?pid=Api&P=0&h=180" },
  { id: 4, name: "Ararat Park Hyatt Moscow", image: "https://tse3.mm.bing.net/th/id/OIP.qfZAw8RfALtBSAvzSK5hhgHaE8?pid=Api&P=0&h=180" },
  { id: 5, name: "Lotte Hotel St. Petersburg", image: "https://tse1.mm.bing.net/th/id/OIP.0M_4z4H4h7qYoRJBRgKppAHaE8?pid=Api&P=0&h=180" },
],
"University of Toronto": [
  { id: 1, name: "Four Seasons Hotel Moscow", image: "https://tse2.mm.bing.net/th/id/OIP.vWj1Tb_7RmgmEpCbtAAjOQHaE8?pid=Api&P=0&h=180" },
  { id: 2, name: "Hotel Metropol Moscow", image: "https://tse2.mm.bing.net/th/id/OIP._8jOjxA4CHbWJwSTIvxVawHaE8?pid=Api&P=0&h=180" },
  { id: 3, name: "Belmond Grand Hotel Europe", image: "https://tse4.mm.bing.net/th/id/OIP.mWtfHuJcD0qXnFqVtkTkGgHaE8?pid=Api&P=0&h=180" },
  { id: 4, name: "Ararat Park Hyatt Moscow", image: "https://tse3.mm.bing.net/th/id/OIP.qfZAw8RfALtBSAvzSK5hhgHaE8?pid=Api&P=0&h=180" },
  { id: 5, name: "Lotte Hotel St. Petersburg", image: "https://tse1.mm.bing.net/th/id/OIP.0M_4z4H4h7qYoRJBRgKppAHaE8?pid=Api&P=0&h=180" },
],
  };

  const hotels = nearbyHotels[name] || [];

  return (
    <div className="container mt-4">
      <h2 className="text-center text-success mb-4">
        Hotels near {name}
      </h2>
      <div className="d-flex flex-wrap justify-content-center gap-3">
        {hotels.length > 0 ? (
          hotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))
        ) : (
          <p className="text-center text-muted">
            No hotel data available for this college.
          </p>
        )}
      </div>
    </div>
  );
}

export default CollegePage;
