var quotes = [
  {
    text: "A room without books is like a body without a soul.",
    author: "Marcus Tullius Cicero",
    image: '<img class="w-25 rounded-circle" src="images/2.jpg" alt="">',
  },

  {
    text: "So many books, so little time.",
    author: "Frank Zappa",
    image: '<img class="w-25 rounded-circle" src="images/3.jpg" alt="">',
  },

  {
    text: "Without music, life would be a mistake.",
    author: "Friedrich Nietzsche",
    image: '<img class="w-25 rounded-circle" src="images/4.jpg" alt="">',
  },

  {
    text: "“Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.”",
    author: "Albert Einstein",
    image: '<img class="w-25 rounded-circle" src="images/5.jpg" alt="">',
  },
];

var cartona = "";

for (var i = 0; i < quotes.length; i++) {
  cartona += `
            
           <div class="col-sm-12 col-md-6 col-lg-4">

                <div class="quote-card">

                    <div>
                        ${quotes[i].image}
                    </div>

                    <h4 class="quote-text">
                        "${quotes[i].text}"
                    </h4>

                    <div class="d-flex justify-content-between align-items-center mt-4">

                        <div>
                            <h6 class="author">${quotes[i].author}</h6>
                            <span class="likes" id="likeCount">0</span> <span class="likes">  like</span>
                        </div>

                        <button id="likeBtn" class="btn btn-warning like-btn">
                            Like
                        </button>

                    </div>

                </div>

            </div>
            `;
}

document.getElementById("quotesRow").innerHTML = cartona;

let count = 0;

document.getElementById("likeBtn").onclick = function () {
  count++;
  document.getElementById("likeCount").innerText = count;
};
