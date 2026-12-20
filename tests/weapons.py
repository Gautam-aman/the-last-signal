p.keyboard.down('Tab');visible('.wheel');snap('wheel');press('2');p.keyboard.up('Tab');visible('#reticle')
assert 'pistol' in p.inner_text('#ammo').lower()
p.mouse.move(600,350);p.mouse.down(button="right");p.wait_for_timeout(550);snap("aim");p.mouse.up(button="right")
press('c');press('r');press('x');hidden('#reticle')
