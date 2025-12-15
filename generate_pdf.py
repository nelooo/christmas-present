from fpdf import FPDF

pdf = FPDF()
pdf.add_page()
pdf.set_font("Arial", size=15)
pdf.cell(200, 10, txt="Merry Christmas!", ln=1, align="C")
pdf.set_font("Arial", size=12)
pdf.cell(200, 10, txt="Congratulations on completing your Intensive English Training.", ln=2, align="C")
pdf.cell(200, 10, txt="Here is your surprise present!", ln=3, align="C")
pdf.output("assets/surprise.pdf")
