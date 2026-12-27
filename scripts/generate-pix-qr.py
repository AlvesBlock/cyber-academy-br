"""Regenera a imagem local a partir do payload JS, sem chamar serviços de pagamentos.
Requer Python, Node.js e reportlab no ambiente do mantenedor.
"""
from pathlib import Path
import subprocess
from reportlab.graphics.barcode.qrencoder import QRCode, QRErrorCorrectLevel

root=Path(__file__).resolve().parent.parent
payload=subprocess.check_output(['node','--input-type=module','-e',"import {pixPayload} from './assets/support.mjs'; process.stdout.write(pixPayload)"],cwd=root,text=True)
qr=QRCode(None,QRErrorCorrectLevel.M)
qr.addData(payload)
qr.make()
size=len(qr.modules)+8
assert len(qr.modules)>21 and all(len(row)==len(qr.modules) for row in qr.modules)
path=''.join(f'M{x+4} {y+4}h1v1h-1z' for y,row in enumerate(qr.modules) for x,v in enumerate(row) if v)
svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}" width="{size*8}" height="{size*8}" shape-rendering="crispEdges"><title>QR Pix de apoio voluntário</title><rect width="{size}" height="{size}" fill="#fff"/><path fill="#000" d="{path}"/></svg>\n'
(root/'assets/pix-apoio.svg').write_text(svg,encoding='utf-8')
print(f'QR gerado: {size-8} módulos, 4 módulos de margem, payload {len(payload)} caracteres')
