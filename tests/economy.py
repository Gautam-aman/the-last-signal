press('ArrowUp');visible('#pocket');press('2');snap('stories');press('2');press('1');hidden('#pocket')
press('ArrowUp');press('1');press('1');press('1');press('f');p.wait_for_function("document.querySelector('#localTip').textContent.includes('Deliver')")
snap('job')
