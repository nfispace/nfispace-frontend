module.exports = {
    customComponent: {
        '.gradient-border-mask': {
            display: 'block',
            position: 'relative',
            /* Don't forget to apply same border radius as pseduo element to this class otherwise the border radius is not applied to backdrop blur. */
        },
        '.gradient-border-mask::before': {
            content: '',
            position: 'absolute',
            inset: 0,
            border: 'solid transparent',
            '-webkit-mask': 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
            mask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
            '-webkit-mask-composite': 'destination-out',
            'mask-composite': 'exclude',
            /* These three lines are to be added manually using tailwind
            border-radius: 999px;
            border-width: 1px;
            background: linear-gradient(180deg, rgba(255, 255, 255, 0.6), rgba(255, 255, 255, 0.2)) border-box; */
        },
    },
}
