export default (text) => ({
    init() {
        this.text = text
    },

    clipboard: null,
    text: null,
    copied: false,
    timeout: null,

    copy () {
        this.$clipboard(this.text)

        this.copied = true

        clearTimeout(this.timeout)

        this.timeout = setTimeout(() => {
            this.copied = false
        }, 3000)
    }
})
