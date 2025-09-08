const journalArticles = [
    {name: 'article1', title: 'Do you think that all psychedelic experiences are somehow similar?', desc: '', tags: ['psychedelics', 'faq']},
]

window.onload = function() {
    var app = new Vue({
        el: '#app',
        data: {
            showDropdown: false,
            journalArticles: journalArticles
        }
    })
}