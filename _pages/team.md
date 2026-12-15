---
permalink: /team/
title: "Team"
# 添加学生时按入学年份填写，photo 选填，未填时显示姓氏。
students:
  - name: 岳沛呈
    year: 2024
    photo: /images/team/Yuepeicheng.jpg
    topic: 半监督遥感影像变化检测
    icon: change
  - name: 剡宇航
    year: 2024
    photo: /images/team/Yanyuhang.jpg
    topic: 遥感影像多源语义分割
    icon: layers
  - name: 牛倩倩
    year: 2024
    photo: /images/team/Niuqianqian.jpg
    topic: 半监督遥感影像语义分割
    icon: layers
  - name: 杨坤鹏
    year: 2025
    photo: /images/team/Yangkunpeng.jpg
    topic: 高光谱视频目标跟踪
    icon: tracking
  - name: 景雄雄
    year: 2025
    photo: /images/team/Jingxiongxiong.jpg
    topic: 遥感影像变化检测与描述
    icon: change
  - name: 李点
    year: 2025
    photo: /images/team/Lidian.jpg
    topic: 建筑物损伤评估
    icon: building
  - name: 常世达
    year: 2026
    photo: /images/team/Changshida.jpg
    topic: 开放词汇遥感影像语义分割
    icon: layers
  - name: 刘江涛
    year: 2026
    photo: /images/team/Liujiangtao.jpg
    topic: 半监督遥感影像变化检测
    icon: change
  - name: 朱桢德
    year: 2026
    photo: /images/team/Zhuzhende.jpg
    topic: 高光谱视频目标跟踪
    icon: tracking
  - name: 贾翔宇
    year: 2026
    photo: /images/team/Jiaxiangyu.jpg
    topic: 遥感影像变化检测与描述
    icon: change
---

<link rel="stylesheet" href="{{ '/assets/css/team.css' | relative_url }}">

{% assign students = page.students %}
{% assign years = students | map: 'year' | uniq %}
<div class="team-directory">
  <div class="team-toolbar">
    <h2 id="students-heading">{% include team-icon.html name="graduate" %}在读研究生 <span class="team-count" aria-live="polite" aria-atomic="true">{{ students | size }} 人</span></h2>
    <div class="team-years" role="group" aria-label="按入学年份筛选" hidden>
      <button type="button" data-year="" aria-pressed="true">全部</button>
      {% for year in years %}
        <button type="button" data-year="{{ year }}" aria-pressed="false">{{ year }} 级</button>
      {% endfor %}
    </div>
  </div>
  <ul class="student-list" aria-labelledby="students-heading">
    {% for student in students %}
      <li class="team-member" data-year="{{ student.year }}">
        {% if student.photo %}
          <img class="student-photo" src="{{ student.photo | relative_url }}" width="80" height="106" alt="{{ student.name | escape }}" decoding="async">
        {% else %}
          <span class="student-photo" aria-hidden="true">{{ student.name | slice: 0 | escape }}</span>
        {% endif %}
        <div class="student-details">
          <h3>{{ student.name | escape }}</h3>
          <span class="team-year">{% include team-icon.html name="calendar" %}{{ student.year }} 级</span>
          <p>{% include team-icon.html name=student.icon %}{{ student.topic | escape }}</p>
        </div>
      </li>
    {% endfor %}
  </ul>
</div>

<script src="{{ '/assets/js/team.js' | relative_url }}" defer></script>
