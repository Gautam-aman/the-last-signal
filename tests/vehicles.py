p.keyboard.down('s');p.wait_for_timeout(1500);p.keyboard.up('s')
visible('#localTip');press('f');visible('#pocket');snap('garage');press('Escape')
press('k');press('s');assert 'Saved' in p.inner_text('#saveNote')
press('l');press('l');hidden('#saves')
